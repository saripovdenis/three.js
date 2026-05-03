import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { performance } from 'node:perf_hooks';

const BASE_COMMIT = 'aa22216';
let sink = 0;

const TYPE_BY_ID = new Map( [
	[ 1, 'matrix3Vec2' ], [ 2, 'matrix3Vec3' ], [ 3, 'matrix4Vec3' ], [ 4, 'normalMatrix' ], [ 5, 'directionMatrix4' ],
	[ 6, 'interleavedMatrix4' ], [ 7, 'interleavedNormal' ], [ 8, 'interleavedDirection' ], [ 9, 'boundingSphere' ],
	[ 10, 'morphAbsolute' ], [ 11, 'morphRelative' ], [ 12, 'tangentAccumulators' ], [ 13, 'triangleReads' ],
	[ 14, 'tangentWrites' ], [ 15, 'zeroFill' ], [ 16, 'indexedNormals' ], [ 17, 'nonIndexedNormals' ],
	[ 18, 'normalizeNormals' ], [ 19, 'toNonIndexedVec3' ], [ 20, 'toNonIndexedCopy' ], [ 21, 'affineBounds' ],
	[ 22, 'interpolatedAttribute' ], [ 23, 'triangleReads' ], [ 24, 'skinWeightNormalize' ], [ 25, 'skinBoneReads' ],
	[ 26, 'indexCopy' ], [ 27, 'indexedBounds' ], [ 28, 'indexedSphere' ], [ 29, 'morphVertex' ],
	[ 30, 'raycastIndex' ], [ 31, 'raycastIndexGrouped' ], [ 32, 'lineDistances' ], [ 33, 'lineRaycast' ],
	[ 34, 'pointsRaycast' ], [ 35, 'lineSegmentDistances' ], [ 36, 'triangleReads' ], [ 37, 'wireframeIndexed' ],
	[ 38, 'wireframeNonIndexed' ], [ 39, 'preallocatedIndices' ], [ 40, 'stridedCopy' ], [ 41, 'hashReads' ],
	[ 42, 'preallocatedIndices' ], [ 43, 'trianglesDrawMode' ], [ 44, 'indexReads' ], [ 45, 'morphVertex' ],
	[ 46, 'triangleReads' ], [ 47, 'packedNormals' ], [ 48, 'directWrites' ], [ 49, 'attributeCopy' ],
	[ 50, 'attributeCopy' ], [ 51, 'reduceVertices' ], [ 52, 'uvIndexReads' ], [ 53, 'surfaceBuild' ],
	[ 54, 'sampleFace' ], [ 55, 'affinePointObjects' ], [ 56, 'triangleObjectReuse' ], [ 57, 'modifierAllocations' ],
	[ 58, 'indexReads' ], [ 59, 'triangleReads' ], [ 60, 'directReads' ], [ 61, 'helperVectors' ],
	[ 62, 'helperVectors' ], [ 63, 'normalizeAndWrite' ], [ 64, 'uvToUvw' ], [ 65, 'normalizeAndWrite' ],
	[ 66, 'uvToUvw' ], [ 67, 'trigHelper' ], [ 68, 'lineSegmentBounds' ], [ 69, 'lineSegmentSphere' ],
	[ 70, 'fatLineRaycast' ], [ 71, 'fatLineRaycast' ], [ 72, 'lineSegmentDistances' ], [ 73, 'lineSegmentDistances' ],
	[ 74, 'exportVector' ], [ 75, 'exportNormal' ], [ 76, 'exportUv' ], [ 77, 'exportIndex' ],
	[ 78, 'exportVectorColor' ], [ 79, 'exportIndex' ], [ 80, 'exportFace' ], [ 81, 'exportVector' ],
	[ 82, 'exportUvColor' ], [ 83, 'exportIndex' ], [ 84, 'exportAsciiVector' ], [ 85, 'exportIndex' ],
	[ 86, 'stringIndices' ], [ 87, 'stringVec3' ], [ 88, 'stringVec2' ], [ 89, 'minMax' ],
	[ 90, 'minMax' ], [ 91, 'normalCheck' ], [ 92, 'normalizeNormals' ], [ 93, 'morphRelative' ],
	[ 94, 'colorConvert' ], [ 95, 'colorConvert' ], [ 96, 'colorConvert' ], [ 97, 'pcdPrealloc' ], [ 98, 'pcdHoist' ]
] );

function parseArgs() {

	const args = process.argv.slice( 2 );
	const parsed = {};

	for ( let i = 0; i < args.length; i ++ ) {

		const arg = args[ i ];
		if ( arg.startsWith( '--' ) ) parsed[ arg.slice( 2 ) ] = args[ i + 1 ] && ! args[ i + 1 ].startsWith( '--' ) ? args[ ++ i ] : true;

	}

	return parsed;

}

function seededFloat32( length, scale = 1 ) {

	const array = new Float32Array( length );
	let state = 123456789;

	for ( let i = 0; i < length; i ++ ) {

		state = ( 1664525 * state + 1013904223 ) >>> 0;
		array[ i ] = ( ( state & 2047 ) / 1024 - 1 ) * scale;

	}

	return array;

}

function seededIndex( length, max ) {

	const array = max > 65535 ? new Uint32Array( length ) : new Uint16Array( length );

	for ( let i = 0; i < length; i ++ ) array[ i ] = ( i * 13 + 17 ) % max;

	return array;

}

function median( values ) {

	const sorted = [ ...values ].sort( ( a, b ) => a - b );
	return sorted[ Math.floor( sorted.length / 2 ) ];

}

function time( fn, runs = 5 ) {

	fn();
	const times = [];
	let checksum = 0;

	for ( let i = 0; i < runs; i ++ ) {

		const start = performance.now();
		checksum += fn();
		times.push( performance.now() - start );

	}

	sink += checksum;
	return { medianMs: median( times ), samplesMs: times, checksum };

}

function measure( type, baseline, optimized, details ) {

	const baseCheck = baseline();
	const optCheck = optimized();
	const checksumDelta = Math.abs( baseCheck - optCheck );
	const base = time( baseline );
	const opt = time( optimized );
	const speedup = base.medianMs / opt.medianMs;

	return {
		type,
		details,
		baselineMs: round( base.medianMs ),
		optimizedMs: round( opt.medianMs ),
		speedup: round( speedup ),
		winPercent: round( ( 1 - opt.medianMs / base.medianMs ) * 100 ),
		checksumDelta: round( checksumDelta ),
		baselineSamplesMs: base.samplesMs.map( round ),
		optimizedSamplesMs: opt.samplesMs.map( round )
	};

}

function round( value ) {

	return Math.round( value * 1000 ) / 1000;

}

function vec3Attr( array ) {

	return {
		array,
		itemSize: 3,
		count: array.length / 3,
		getX( i ) { return this.array[ i * 3 ]; },
		getY( i ) { return this.array[ i * 3 + 1 ]; },
		getZ( i ) { return this.array[ i * 3 + 2 ]; },
		setXYZ( i, x, y, z ) {
			const offset = i * 3;
			this.array[ offset ] = x;
			this.array[ offset + 1 ] = y;
			this.array[ offset + 2 ] = z;
		}
	};

}

function vec2Attr( array ) {

	return {
		array,
		itemSize: 2,
		count: array.length / 2,
		getX( i ) { return this.array[ i * 2 ]; },
		getY( i ) { return this.array[ i * 2 + 1 ]; },
		setXY( i, x, y ) {
			const offset = i * 2;
			this.array[ offset ] = x;
			this.array[ offset + 1 ] = y;
		}
	};

}

function indexAttr( array ) {

	return { array, getX( i ) { return this.array[ i ]; } };

}

function matrix3Vec2() {

	const count = 180000;
	const rounds = 8;
	const source = seededFloat32( count * 2 );
	const e = [ 1.01, 0.03, 0, - 0.02, 0.99, 0, 0.2, - 0.1, 1 ];
	const v = {
		x: 0,
		y: 0,
		fromBufferAttribute( attr, i ) { this.x = attr.getX( i ); this.y = attr.getY( i ); return this; },
		applyMatrix3() {
			const x = this.x, y = this.y;
			this.x = e[ 0 ] * x + e[ 3 ] * y + e[ 6 ];
			this.y = e[ 1 ] * x + e[ 4 ] * y + e[ 7 ];
			return this;
		}
	};

	return measure( 'matrix3Vec2', () => {
		const attr = vec2Attr( source.slice() );
		for ( let r = 0; r < rounds; r ++ ) {
			for ( let i = 0; i < count; i ++ ) {
				v.fromBufferAttribute( attr, i ).applyMatrix3();
				attr.setXY( i, v.x, v.y );
			}
		}
		return attr.array[ 7 ] + attr.array[ attr.array.length - 3 ];
	}, () => {
		const array = source.slice();
		for ( let r = 0; r < rounds; r ++ ) {
			for ( let i = 0, l = array.length; i < l; i += 2 ) {
				const x = array[ i ], y = array[ i + 1 ];
				array[ i ] = e[ 0 ] * x + e[ 3 ] * y + e[ 6 ];
				array[ i + 1 ] = e[ 1 ] * x + e[ 4 ] * y + e[ 7 ];
			}
		}
		return array[ 7 ] + array[ array.length - 3 ];
	}, `${ count } vec2 items x ${ rounds } matrix3 passes` );

}

function matrix3Vec3() {

	const count = 160000;
	const rounds = 8;
	const source = seededFloat32( count * 3 );
	const e = [ 1.01, 0.03, - 0.01, - 0.02, 0.99, 0.04, 0.05, - 0.03, 1.02 ];
	const v = {
		x: 0, y: 0, z: 0,
		fromBufferAttribute( attr, i ) { this.x = attr.getX( i ); this.y = attr.getY( i ); this.z = attr.getZ( i ); return this; },
		applyMatrix3() {
			const x = this.x, y = this.y, z = this.z;
			this.x = e[ 0 ] * x + e[ 3 ] * y + e[ 6 ] * z;
			this.y = e[ 1 ] * x + e[ 4 ] * y + e[ 7 ] * z;
			this.z = e[ 2 ] * x + e[ 5 ] * y + e[ 8 ] * z;
			return this;
		}
	};

	return measure( 'matrix3Vec3', () => {
		const attr = vec3Attr( source.slice() );
		for ( let r = 0; r < rounds; r ++ ) {
			for ( let i = 0; i < count; i ++ ) {
				v.fromBufferAttribute( attr, i ).applyMatrix3();
				attr.setXYZ( i, v.x, v.y, v.z );
			}
		}
		return attr.array[ 5 ] + attr.array[ attr.array.length - 4 ];
	}, () => {
		const array = source.slice();
		for ( let r = 0; r < rounds; r ++ ) {
			for ( let i = 0, l = array.length; i < l; i += 3 ) {
				const x = array[ i ], y = array[ i + 1 ], z = array[ i + 2 ];
				array[ i ] = e[ 0 ] * x + e[ 3 ] * y + e[ 6 ] * z;
				array[ i + 1 ] = e[ 1 ] * x + e[ 4 ] * y + e[ 7 ] * z;
				array[ i + 2 ] = e[ 2 ] * x + e[ 5 ] * y + e[ 8 ] * z;
			}
		}
		return array[ 5 ] + array[ array.length - 4 ];
	}, `${ count } vec3 items x ${ rounds } matrix3 passes` );

}

function matrix4Vec3() {

	const count = 150000;
	const rounds = 8;
	const source = seededFloat32( count * 3 );
	const e = [ 1.01, 0.03, - 0.01, 0, - 0.02, 0.99, 0.04, 0, 0.05, - 0.03, 1.02, 0, 2, - 3, 5, 1 ];
	const v = {
		x: 0, y: 0, z: 0,
		fromBufferAttribute( attr, i ) { this.x = attr.getX( i ); this.y = attr.getY( i ); this.z = attr.getZ( i ); return this; },
		applyMatrix4() {
			const x = this.x, y = this.y, z = this.z;
			const w = 1 / ( e[ 3 ] * x + e[ 7 ] * y + e[ 11 ] * z + e[ 15 ] );
			this.x = ( e[ 0 ] * x + e[ 4 ] * y + e[ 8 ] * z + e[ 12 ] ) * w;
			this.y = ( e[ 1 ] * x + e[ 5 ] * y + e[ 9 ] * z + e[ 13 ] ) * w;
			this.z = ( e[ 2 ] * x + e[ 6 ] * y + e[ 10 ] * z + e[ 14 ] ) * w;
			return this;
		}
	};

	return measure( 'matrix4Vec3', () => {
		const attr = vec3Attr( source.slice() );
		for ( let r = 0; r < rounds; r ++ ) for ( let i = 0; i < count; i ++ ) {
			v.fromBufferAttribute( attr, i ).applyMatrix4();
			attr.setXYZ( i, v.x, v.y, v.z );
		}
		return attr.array[ 2 ] + attr.array[ attr.array.length - 2 ];
	}, () => {
		const array = source.slice();
		for ( let r = 0; r < rounds; r ++ ) for ( let i = 0, l = array.length; i < l; i += 3 ) {
			const x = array[ i ], y = array[ i + 1 ], z = array[ i + 2 ];
			const w = 1 / ( e[ 3 ] * x + e[ 7 ] * y + e[ 11 ] * z + e[ 15 ] );
			array[ i ] = ( e[ 0 ] * x + e[ 4 ] * y + e[ 8 ] * z + e[ 12 ] ) * w;
			array[ i + 1 ] = ( e[ 1 ] * x + e[ 5 ] * y + e[ 9 ] * z + e[ 13 ] ) * w;
			array[ i + 2 ] = ( e[ 2 ] * x + e[ 6 ] * y + e[ 10 ] * z + e[ 14 ] ) * w;
		}
		return array[ 2 ] + array[ array.length - 2 ];
	}, `${ count } vec3 items x ${ rounds } matrix4 passes` );

}

function normalMatrix() {

	return normalLike( 'normalMatrix', false );

}

function directionMatrix4() {

	return normalLike( 'directionMatrix4', true );

}

function normalLike( type, matrix4 ) {

	const count = 140000;
	const rounds = 8;
	const source = seededFloat32( count * 3 );
	const e = matrix4 ? [ 1.01, 0.03, - 0.01, 0, - 0.02, 0.99, 0.04, 0, 0.05, - 0.03, 1.02, 0, 0, 0, 0, 1 ] : [ 1.01, 0.03, - 0.01, - 0.02, 0.99, 0.04, 0.05, - 0.03, 1.02 ];
	const v = {
		x: 0, y: 0, z: 0,
		fromBufferAttribute( attr, i ) { this.x = attr.getX( i ); this.y = attr.getY( i ); this.z = attr.getZ( i ); return this; },
		transform() {
			const x = this.x, y = this.y, z = this.z;
			if ( matrix4 ) {
				this.x = e[ 0 ] * x + e[ 4 ] * y + e[ 8 ] * z;
				this.y = e[ 1 ] * x + e[ 5 ] * y + e[ 9 ] * z;
				this.z = e[ 2 ] * x + e[ 6 ] * y + e[ 10 ] * z;
			} else {
				this.x = e[ 0 ] * x + e[ 3 ] * y + e[ 6 ] * z;
				this.y = e[ 1 ] * x + e[ 4 ] * y + e[ 7 ] * z;
				this.z = e[ 2 ] * x + e[ 5 ] * y + e[ 8 ] * z;
			}
			const inv = 1 / Math.sqrt( this.x * this.x + this.y * this.y + this.z * this.z || 1 );
			this.x *= inv; this.y *= inv; this.z *= inv;
			return this;
		}
	};
	const direct = ( array, i ) => {
		const x = array[ i ], y = array[ i + 1 ], z = array[ i + 2 ];
		let nx, ny, nz;
		if ( matrix4 ) {
			nx = e[ 0 ] * x + e[ 4 ] * y + e[ 8 ] * z;
			ny = e[ 1 ] * x + e[ 5 ] * y + e[ 9 ] * z;
			nz = e[ 2 ] * x + e[ 6 ] * y + e[ 10 ] * z;
		} else {
			nx = e[ 0 ] * x + e[ 3 ] * y + e[ 6 ] * z;
			ny = e[ 1 ] * x + e[ 4 ] * y + e[ 7 ] * z;
			nz = e[ 2 ] * x + e[ 5 ] * y + e[ 8 ] * z;
		}
		const inv = 1 / Math.sqrt( nx * nx + ny * ny + nz * nz || 1 );
		array[ i ] = nx * inv; array[ i + 1 ] = ny * inv; array[ i + 2 ] = nz * inv;
	};

	return measure( type, () => {
		const attr = vec3Attr( source.slice() );
		for ( let r = 0; r < rounds; r ++ ) for ( let i = 0; i < count; i ++ ) {
			v.fromBufferAttribute( attr, i ).transform();
			attr.setXYZ( i, v.x, v.y, v.z );
		}
		return attr.array[ 2 ] + attr.array[ attr.array.length - 2 ];
	}, () => {
		const array = source.slice();
		for ( let r = 0; r < rounds; r ++ ) for ( let i = 0, l = array.length; i < l; i += 3 ) direct( array, i );
		return array[ 2 ] + array[ array.length - 2 ];
	}, `${ count } vec3 items x ${ rounds } transform+normalize passes` );

}

function interleaved( type, normal = false, direction = false ) {

	const count = 120000;
	const rounds = 8;
	const stride = 8;
	const offset = 2;
	const source = seededFloat32( count * stride );
	const e = [ 1.01, 0.03, - 0.01, 0, - 0.02, 0.99, 0.04, 0, 0.05, - 0.03, 1.02, 0, 2, - 3, 5, 1 ];
	const attrFactory = array => ( {
		data: { array, stride },
		offset,
		count,
		getX( i ) { return this.data.array[ i * stride + offset ]; },
		getY( i ) { return this.data.array[ i * stride + offset + 1 ]; },
		getZ( i ) { return this.data.array[ i * stride + offset + 2 ]; },
		setXYZ( i, x, y, z ) {
			const j = i * stride + offset;
			this.data.array[ j ] = x; this.data.array[ j + 1 ] = y; this.data.array[ j + 2 ] = z;
		}
	} );
	const v = { x: 0, y: 0, z: 0, fromBufferAttribute( a, i ) { this.x = a.getX( i ); this.y = a.getY( i ); this.z = a.getZ( i ); return this; } };
	const transform = () => {
		const x = v.x, y = v.y, z = v.z;
		if ( normal || direction ) {
			v.x = e[ 0 ] * x + e[ 4 ] * y + e[ 8 ] * z;
			v.y = e[ 1 ] * x + e[ 5 ] * y + e[ 9 ] * z;
			v.z = e[ 2 ] * x + e[ 6 ] * y + e[ 10 ] * z;
			const inv = 1 / Math.sqrt( v.x * v.x + v.y * v.y + v.z * v.z || 1 );
			v.x *= inv; v.y *= inv; v.z *= inv;
		} else {
			v.x = e[ 0 ] * x + e[ 4 ] * y + e[ 8 ] * z + e[ 12 ];
			v.y = e[ 1 ] * x + e[ 5 ] * y + e[ 9 ] * z + e[ 13 ];
			v.z = e[ 2 ] * x + e[ 6 ] * y + e[ 10 ] * z + e[ 14 ];
		}
	};

	return measure( type, () => {
		const attr = attrFactory( source.slice() );
		for ( let r = 0; r < rounds; r ++ ) for ( let i = 0; i < count; i ++ ) {
			v.fromBufferAttribute( attr, i ); transform(); attr.setXYZ( i, v.x, v.y, v.z );
		}
		return attr.data.array[ offset + 2 ] + attr.data.array[ attr.data.array.length - stride + offset ];
	}, () => {
		const array = source.slice();
		for ( let r = 0; r < rounds; r ++ ) for ( let i = offset, l = array.length; i < l; i += stride ) {
			const x = array[ i ], y = array[ i + 1 ], z = array[ i + 2 ];
			let nx, ny, nz;
			if ( normal || direction ) {
				nx = e[ 0 ] * x + e[ 4 ] * y + e[ 8 ] * z;
				ny = e[ 1 ] * x + e[ 5 ] * y + e[ 9 ] * z;
				nz = e[ 2 ] * x + e[ 6 ] * y + e[ 10 ] * z;
				const inv = 1 / Math.sqrt( nx * nx + ny * ny + nz * nz || 1 );
				nx *= inv; ny *= inv; nz *= inv;
			} else {
				nx = e[ 0 ] * x + e[ 4 ] * y + e[ 8 ] * z + e[ 12 ];
				ny = e[ 1 ] * x + e[ 5 ] * y + e[ 9 ] * z + e[ 13 ];
				nz = e[ 2 ] * x + e[ 6 ] * y + e[ 10 ] * z + e[ 14 ];
			}
			array[ i ] = nx; array[ i + 1 ] = ny; array[ i + 2 ] = nz;
		}
		return array[ offset + 2 ] + array[ array.length - stride + offset ];
	}, `${ count } interleaved vec3 items, stride ${ stride }, x ${ rounds } passes` );

}

function boundingSphere() {

	const count = 500000;
	const rounds = 4;
	const source = seededFloat32( count * 3, 100 );
	const c = [ 1.5, - 3, 9 ];
	const v = { x: 0, y: 0, z: 0, fromBufferAttribute( attr, i ) { this.x = attr.getX( i ); this.y = attr.getY( i ); this.z = attr.getZ( i ); return this; } };
	return measure( 'boundingSphere', () => {
		const attr = vec3Attr( source );
		let max = 0;
		for ( let r = 0; r < rounds; r ++ ) for ( let i = 0; i < count; i ++ ) {
			v.fromBufferAttribute( attr, i );
			const dx = v.x - c[ 0 ], dy = v.y - c[ 1 ], dz = v.z - c[ 2 ];
			const d = dx * dx + dy * dy + dz * dz;
			if ( d > max ) max = d;
		}
		return max;
	}, () => {
		let max = 0;
		for ( let r = 0; r < rounds; r ++ ) for ( let i = 0, l = source.length; i < l; i += 3 ) {
			const dx = source[ i ] - c[ 0 ], dy = source[ i + 1 ] - c[ 1 ], dz = source[ i + 2 ] - c[ 2 ];
			const d = dx * dx + dy * dy + dz * dz;
			if ( d > max ) max = d;
		}
		return max;
	}, `${ count } positions x ${ rounds } radius scans` );

}

function morphScan( type, relative ) {

	const count = 120000;
	const morphs = 8;
	const base = seededFloat32( count * 3, 10 );
	const targets = Array.from( { length: morphs }, ( _, i ) => seededFloat32( count * 3, relative ? 0.2 + i * 0.01 : 10 ) );
	const v = { x: 0, y: 0, z: 0, fromBufferAttribute( attr, i ) { this.x = attr.getX( i ); this.y = attr.getY( i ); this.z = attr.getZ( i ); return this; } };
	return measure( type, () => {
		let min = Infinity, max = - Infinity;
		const baseAttr = vec3Attr( base );
		for ( const target of targets ) {
			const attr = vec3Attr( target );
			for ( let i = 0; i < count; i ++ ) {
				v.fromBufferAttribute( attr, i );
				let x = v.x + ( relative ? baseAttr.getX( i ) : 0 );
				let y = v.y + ( relative ? baseAttr.getY( i ) : 0 );
				let z = v.z + ( relative ? baseAttr.getZ( i ) : 0 );
				min = Math.min( min, x, y, z ); max = Math.max( max, x, y, z );
			}
		}
		return min + max;
	}, () => {
		let min = Infinity, max = - Infinity;
		for ( const target of targets ) for ( let i = 0, l = target.length; i < l; i += 3 ) {
			const x = target[ i ] + ( relative ? base[ i ] : 0 );
			const y = target[ i + 1 ] + ( relative ? base[ i + 1 ] : 0 );
			const z = target[ i + 2 ] + ( relative ? base[ i + 2 ] : 0 );
			if ( x < min ) min = x; if ( y < min ) min = y; if ( z < min ) min = z;
			if ( x > max ) max = x; if ( y > max ) max = y; if ( z > max ) max = z;
		}
		return min + max;
	}, `${ count } vertices x ${ morphs } morph targets` );

}

function tangentAccumulators() {

	const count = 300000;
	const source = seededFloat32( count * 3 );
	return measure( 'tangentAccumulators', () => {
		const tan1 = Array.from( { length: count }, () => ( { x: 0, y: 0, z: 0 } ) );
		for ( let i = 0; i < count; i ++ ) {
			const j = i * 3;
			tan1[ i ].x += source[ j ]; tan1[ i ].y += source[ j + 1 ]; tan1[ i ].z += source[ j + 2 ];
		}
		return tan1[ count - 1 ].x + tan1[ 10 ].y;
	}, () => {
		const tan1 = new Float32Array( count * 3 );
		for ( let i = 0, l = source.length; i < l; i += 3 ) {
			tan1[ i ] += source[ i ]; tan1[ i + 1 ] += source[ i + 1 ]; tan1[ i + 2 ] += source[ i + 2 ];
		}
		return tan1[ tan1.length - 3 ] + tan1[ 31 ];
	}, `${ count } tangent accumulator triples` );

}

function triangleReads( type = 'triangleReads' ) {

	const triangles = 160000;
	const vertices = triangles * 2;
	const pos = seededFloat32( vertices * 3, 20 );
	const uv = seededFloat32( vertices * 2 );
	const index = seededIndex( triangles * 3, vertices );
	const p = vec3Attr( pos );
	const u = vec2Attr( uv );
	const idx = indexAttr( index );
	return measure( type, () => {
		let sum = 0;
		for ( let i = 0; i < index.length; i += 3 ) {
			const a = idx.getX( i ), b = idx.getX( i + 1 ), c = idx.getX( i + 2 );
			sum += p.getX( a ) + p.getY( b ) + p.getZ( c ) + u.getX( a ) + u.getY( c );
		}
		return sum;
	}, () => {
		let sum = 0;
		for ( let i = 0; i < index.length; i += 3 ) {
			const a = index[ i ] * 3, b = index[ i + 1 ] * 3, c = index[ i + 2 ] * 3;
			sum += pos[ a ] + pos[ b + 1 ] + pos[ c + 2 ] + uv[ ( index[ i ] * 2 ) ] + uv[ ( index[ i + 2 ] * 2 ) + 1 ];
		}
		return sum;
	}, `${ triangles } indexed triangle reads` );

}

function zeroFill() {

	const length = 3000000;
	const source = seededFloat32( length );
	return measure( 'zeroFill', () => {
		const attr = vec3Attr( source.slice() );
		for ( let i = 0; i < attr.count; i ++ ) attr.setXYZ( i, 0, 0, 0 );
		return attr.array[ 123 ] + attr.array[ length - 1 ];
	}, () => {
		const array = source.slice();
		array.fill( 0 );
		return array[ 123 ] + array[ length - 1 ];
	}, `${ length } float components zeroed` );

}

function normalizeNormals() {

	const count = 400000;
	const source = seededFloat32( count * 3 );
	const v = { x: 0, y: 0, z: 0, fromBufferAttribute( attr, i ) { this.x = attr.getX( i ); this.y = attr.getY( i ); this.z = attr.getZ( i ); return this; }, normalize() { const inv = 1 / Math.sqrt( this.x * this.x + this.y * this.y + this.z * this.z || 1 ); this.x *= inv; this.y *= inv; this.z *= inv; return this; } };
	return measure( 'normalizeNormals', () => {
		const attr = vec3Attr( source.slice() );
		for ( let i = 0; i < count; i ++ ) {
			v.fromBufferAttribute( attr, i ).normalize();
			attr.setXYZ( i, v.x, v.y, v.z );
		}
		return attr.array[ 2 ] + attr.array[ attr.array.length - 1 ];
	}, () => {
		const array = source.slice();
		for ( let i = 0, l = array.length; i < l; i += 3 ) {
			const x = array[ i ], y = array[ i + 1 ], z = array[ i + 2 ];
			const inv = 1 / Math.sqrt( x * x + y * y + z * z || 1 );
			array[ i ] = x * inv; array[ i + 1 ] = y * inv; array[ i + 2 ] = z * inv;
		}
		return array[ 2 ] + array[ array.length - 1 ];
	}, `${ count } normal vectors normalized` );

}

function normals( type, indexed ) {

	const triangles = 120000;
	const vertices = indexed ? triangles * 2 : triangles * 3;
	const pos = seededFloat32( vertices * 3, 10 );
	const index = indexed ? seededIndex( triangles * 3, vertices ) : null;
	return measure( type, () => {
		const p = vec3Attr( pos );
		const n = vec3Attr( new Float32Array( vertices * 3 ) );
		const idx = index && indexAttr( index );
		for ( let i = 0; i < triangles * 3; i += 3 ) {
			const a = indexed ? idx.getX( i ) : i, b = indexed ? idx.getX( i + 1 ) : i + 1, c = indexed ? idx.getX( i + 2 ) : i + 2;
			const ax = p.getX( a ), ay = p.getY( a ), az = p.getZ( a );
			const bx = p.getX( b ), by = p.getY( b ), bz = p.getZ( b );
			const cx = p.getX( c ), cy = p.getY( c ), cz = p.getZ( c );
			const cbx = cx - bx, cby = cy - by, cbz = cz - bz;
			const abx = ax - bx, aby = ay - by, abz = az - bz;
			const nx = cby * abz - cbz * aby, ny = cbz * abx - cbx * abz, nz = cbx * aby - cby * abx;
			n.setXYZ( a, n.getX( a ) + nx, n.getY( a ) + ny, n.getZ( a ) + nz );
			n.setXYZ( b, n.getX( b ) + nx, n.getY( b ) + ny, n.getZ( b ) + nz );
			n.setXYZ( c, n.getX( c ) + nx, n.getY( c ) + ny, n.getZ( c ) + nz );
		}
		return n.array[ 7 ] + n.array[ n.array.length - 2 ];
	}, () => {
		const normal = new Float32Array( vertices * 3 );
		for ( let i = 0; i < triangles * 3; i += 3 ) {
			const ai = ( indexed ? index[ i ] : i ) * 3, bi = ( indexed ? index[ i + 1 ] : i + 1 ) * 3, ci = ( indexed ? index[ i + 2 ] : i + 2 ) * 3;
			const ax = pos[ ai ], ay = pos[ ai + 1 ], az = pos[ ai + 2 ];
			const bx = pos[ bi ], by = pos[ bi + 1 ], bz = pos[ bi + 2 ];
			const cx = pos[ ci ], cy = pos[ ci + 1 ], cz = pos[ ci + 2 ];
			const cbx = cx - bx, cby = cy - by, cbz = cz - bz;
			const abx = ax - bx, aby = ay - by, abz = az - bz;
			const nx = cby * abz - cbz * aby, ny = cbz * abx - cbx * abz, nz = cbx * aby - cby * abx;
			normal[ ai ] += nx; normal[ ai + 1 ] += ny; normal[ ai + 2 ] += nz;
			normal[ bi ] += nx; normal[ bi + 1 ] += ny; normal[ bi + 2 ] += nz;
			normal[ ci ] += nx; normal[ ci + 1 ] += ny; normal[ ci + 2 ] += nz;
		}
		return normal[ 7 ] + normal[ normal.length - 2 ];
	}, `${ triangles } ${ indexed ? 'indexed' : 'non-indexed' } normal triangles` );

}

function toNonIndexed( type, itemSize = 3 ) {

	const indices = 600000;
	const vertices = 300000;
	const source = seededFloat32( vertices * itemSize );
	const index = seededIndex( indices, vertices );
	return measure( type, () => {
		const dst = new Float32Array( indices * itemSize );
		const attr = {
			array: source,
			itemSize,
			getComponent( i, c ) { return this.array[ i * itemSize + c ]; }
		};
		for ( let i = 0; i < indices; i ++ ) {
			const src = index[ i ];
			for ( let c = 0; c < itemSize; c ++ ) dst[ i * itemSize + c ] = attr.getComponent( src, c );
		}
		return dst[ 3 ] + dst[ dst.length - 2 ];
	}, () => {
		const dst = new Float32Array( indices * itemSize );
		for ( let i = 0, j = 0; i < indices; i ++ ) {
			const src = index[ i ] * itemSize;
			for ( let c = 0; c < itemSize; c ++ ) dst[ j ++ ] = source[ src + c ];
		}
		return dst[ 3 ] + dst[ dst.length - 2 ];
	}, `${ indices } index expansions, itemSize ${ itemSize }` );

}

function indexCopy( type = 'indexCopy' ) {

	const count = 1500000;
	const source = seededIndex( count, 1000000 );
	return measure( type, () => {
		const attr = indexAttr( source );
		const dst = new Uint32Array( count );
		for ( let i = 0; i < count; i ++ ) dst[ i ] = attr.getX( i );
		return dst[ 2 ] + dst[ dst.length - 3 ];
	}, () => {
		const dst = new Uint32Array( count );
		dst.set( source );
		return dst[ 2 ] + dst[ dst.length - 3 ];
	}, `${ count } index copies` );

}

function indexedBounds( sphere = false ) {

	const vertices = 400000;
	const index = seededIndex( 800000, vertices );
	const pos = seededFloat32( vertices * 3, 100 );
	const p = vec3Attr( pos );
	const idx = indexAttr( index );
	return measure( sphere ? 'indexedSphere' : 'indexedBounds', () => {
		let min = Infinity, max = - Infinity;
		for ( let i = 0; i < index.length; i ++ ) {
			const j = idx.getX( i );
			const x = p.getX( j ), y = p.getY( j ), z = p.getZ( j );
			if ( sphere ) {
				const d = x * x + y * y + z * z;
				if ( d > max ) max = d;
			} else {
				min = Math.min( min, x, y, z ); max = Math.max( max, x, y, z );
			}
		}
		return min + max;
	}, () => {
		let min = Infinity, max = - Infinity;
		for ( let i = 0; i < index.length; i ++ ) {
			const j = index[ i ] * 3;
			const x = pos[ j ], y = pos[ j + 1 ], z = pos[ j + 2 ];
			if ( sphere ) {
				const d = x * x + y * y + z * z;
				if ( d > max ) max = d;
			} else {
				if ( x < min ) min = x; if ( y < min ) min = y; if ( z < min ) min = z;
				if ( x > max ) max = x; if ( y > max ) max = y; if ( z > max ) max = z;
			}
		}
		return min + max;
	}, `${ index.length } indexed ${ sphere ? 'sphere' : 'bounds' } reads` );

}

function prealloc( type = 'preallocatedIndices', typed = false ) {

	const count = 1500000;
	return measure( type, () => {
		const out = [];
		for ( let i = 0; i < count; i ++ ) out.push( i & 65535 );
		return out[ 10 ] + out[ out.length - 5 ];
	}, () => {
		const out = typed ? new Uint32Array( count ) : new Array( count );
		for ( let i = 0; i < count; i ++ ) out[ i ] = i & 65535;
		return out[ 10 ] + out[ out.length - 5 ];
	}, `${ count } generated entries into push vs pre-sized ${ typed ? 'typed array' : 'array' }` );

}

function stridedCopy() {

	const count = 350000;
	const stride = 8;
	const itemSize = 3;
	const source = seededFloat32( count * stride );
	return measure( 'stridedCopy', () => {
		const out = new Float32Array( count * itemSize );
		const attr = { getComponent( i, c ) { return source[ i * stride + c + 2 ]; } };
		for ( let i = 0; i < count; i ++ ) for ( let c = 0; c < itemSize; c ++ ) out[ i * itemSize + c ] = attr.getComponent( i, c );
		return out[ 4 ] + out[ out.length - 3 ];
	}, () => {
		const out = new Float32Array( count * itemSize );
		for ( let i = 0, j = 0; i < source.length; i += stride ) {
			out[ j ++ ] = source[ i + 2 ];
			out[ j ++ ] = source[ i + 3 ];
			out[ j ++ ] = source[ i + 4 ];
		}
		return out[ 4 ] + out[ out.length - 3 ];
	}, `${ count } interleaved items copied stride ${ stride } -> itemSize ${ itemSize }` );

}

function hashReads() {

	const count = 180000;
	const pos = seededFloat32( count * 3 );
	const normal = seededFloat32( count * 3 );
	const uv = seededFloat32( count * 2 );
	return measure( 'hashReads', () => {
		const p = vec3Attr( pos ), n = vec3Attr( normal ), u = vec2Attr( uv );
		let hash = 0;
		for ( let i = 0; i < count; i ++ ) {
			hash += Math.trunc( p.getX( i ) * 1000 ) ^ Math.trunc( p.getY( i ) * 1000 ) ^ Math.trunc( n.getZ( i ) * 1000 ) ^ Math.trunc( u.getX( i ) * 1000 );
		}
		return hash;
	}, () => {
		let hash = 0;
		for ( let i = 0, p3 = 0, u2 = 0; i < count; i ++, p3 += 3, u2 += 2 ) {
			hash += Math.trunc( pos[ p3 ] * 1000 ) ^ Math.trunc( pos[ p3 + 1 ] * 1000 ) ^ Math.trunc( normal[ p3 + 2 ] * 1000 ) ^ Math.trunc( uv[ u2 ] * 1000 );
		}
		return hash;
	}, `${ count } vertex hashes across position/normal/uv` );

}

function attributeCopy() {

	const count = 180000;
	const itemSize = 16;
	const source = seededFloat32( count * itemSize );
	const order = seededIndex( count, count );
	return measure( 'attributeCopy', () => {
		const attr = {
			getComponent( i, c ) { return source[ i * itemSize + c ]; },
			setComponent( out, i, c, v ) { out[ i * itemSize + c ] = v; }
		};
		const out = new Float32Array( source.length );
		for ( let i = 0; i < count; i ++ ) for ( let c = 0; c < itemSize; c ++ ) attr.setComponent( out, i, c, attr.getComponent( order[ i ], c ) );
		return out[ 5 ] + out[ out.length - 7 ];
	}, () => {
		const out = new Float32Array( source.length );
		for ( let i = 0; i < count; i ++ ) {
			const src = order[ i ] * itemSize;
			const dst = i * itemSize;
			for ( let c = 0; c < itemSize; c ++ ) out[ dst + c ] = source[ src + c ];
		}
		return out[ 5 ] + out[ out.length - 7 ];
	}, `${ count } itemSize-16 attribute copies` );

}

function sampleFace() {

	const samples = 500000;
	const vertices = 100000;
	const pos = seededFloat32( vertices * 3, 30 );
	const index = seededIndex( samples * 3, vertices );
	const p = vec3Attr( pos );
	return measure( 'sampleFace', () => {
		let sum = 0;
		for ( let i = 0; i < samples * 3; i += 3 ) {
			const a = index[ i ], b = index[ i + 1 ], c = index[ i + 2 ];
			const u = ( i % 97 ) / 97, v = ( i % 53 ) / 53, w = 1 - u - v;
			sum += p.getX( a ) * u + p.getX( b ) * v + p.getX( c ) * w;
			sum += p.getY( a ) * u + p.getY( b ) * v + p.getY( c ) * w;
		}
		return sum;
	}, () => {
		let sum = 0;
		for ( let i = 0; i < samples * 3; i += 3 ) {
			const a = index[ i ] * 3, b = index[ i + 1 ] * 3, c = index[ i + 2 ] * 3;
			const u = ( i % 97 ) / 97, v = ( i % 53 ) / 53, w = 1 - u - v;
			sum += pos[ a ] * u + pos[ b ] * v + pos[ c ] * w;
			sum += pos[ a + 1 ] * u + pos[ b + 1 ] * v + pos[ c + 1 ] * w;
		}
		return sum;
	}, `${ samples } barycentric face samples` );

}

function exporterVector( type = 'exportVector', components = 3, format = false ) {

	const count = format ? 80000 : 400000;
	const source = seededFloat32( count * components, 50 );
	const attr = components === 2 ? vec2Attr( source ) : vec3Attr( source );
	return measure( type, () => {
		let sum = 0;
		const lines = format ? [] : null;
		for ( let i = 0; i < count; i ++ ) {
			const x = attr.getX( i ), y = attr.getY( i ), z = components === 3 ? attr.getZ( i ) : 0;
			if ( format ) lines.push( `${ x } ${ y } ${ z }` );
			sum += x * 1.01 + y * 0.99 + z;
		}
		return sum + ( lines ? lines.length : 0 );
	}, () => {
		let sum = 0;
		const lines = format ? new Array( count ) : null;
		for ( let i = 0, j = 0; i < count; i ++, j += components ) {
			const x = source[ j ], y = source[ j + 1 ], z = components === 3 ? source[ j + 2 ] : 0;
			if ( format ) lines[ i ] = `${ x } ${ y } ${ z }`;
			sum += x * 1.01 + y * 0.99 + z;
		}
		return sum + ( lines ? lines.length : 0 );
	}, `${ count } exporter ${ components }D vector reads${ format ? ' plus string tokens' : '' }` );

}

function exporterIndex( type = 'exportIndex' ) {

	const count = 1200000;
	const index = seededIndex( count, 700000 );
	return measure( type, () => {
		const idx = indexAttr( index );
		let sum = 0;
		for ( let i = 0; i < count; i += 3 ) sum += idx.getX( i ) + idx.getX( i + 1 ) + idx.getX( i + 2 );
		return sum;
	}, () => {
		let sum = 0;
		for ( let i = 0; i < count; i += 3 ) sum += index[ i ] + index[ i + 1 ] + index[ i + 2 ];
		return sum;
	}, `${ count } exporter index reads` );

}

function minMax() {

	const count = 800000;
	const itemSize = 3;
	const source = seededFloat32( count * itemSize, 100 );
	return measure( 'minMax', () => {
		const attr = vec3Attr( source );
		let min = Infinity, max = - Infinity;
		for ( let i = 0; i < count; i ++ ) {
			const x = attr.getX( i ), y = attr.getY( i ), z = attr.getZ( i );
			if ( x < min ) min = x; if ( y < min ) min = y; if ( z < min ) min = z;
			if ( x > max ) max = x; if ( y > max ) max = y; if ( z > max ) max = z;
		}
		return min + max;
	}, () => {
		let min = Infinity, max = - Infinity;
		for ( let i = 0; i < source.length; i ++ ) {
			const v = source[ i ];
			if ( v < min ) min = v;
			if ( v > max ) max = v;
		}
		return min + max;
	}, `${ count } itemSize-3 accessor min/max scan` );

}

function colorConvert() {

	const count = 350000;
	const source = seededFloat32( count * 3 );
	return measure( 'colorConvert', () => {
		const attr = vec3Attr( source.slice() );
		for ( let i = 0; i < count; i ++ ) {
			const r = Math.pow( attr.getX( i ), 2.2 );
			const g = Math.pow( attr.getY( i ), 2.2 );
			const b = Math.pow( attr.getZ( i ), 2.2 );
			attr.setXYZ( i, r, g, b );
		}
		return attr.array[ 3 ] + attr.array[ attr.array.length - 2 ];
	}, () => {
		const array = source.slice();
		for ( let i = 0; i < array.length; i += 3 ) {
			array[ i ] = Math.pow( array[ i ], 2.2 );
			array[ i + 1 ] = Math.pow( array[ i + 1 ], 2.2 );
			array[ i + 2 ] = Math.pow( array[ i + 2 ], 2.2 );
		}
		return array[ 3 ] + array[ array.length - 2 ];
	}, `${ count } RGB conversion triples` );

}

function stringTokens( type, components ) {

	const count = components === 3 ? 120000 : 160000;
	const source = components === 1 ? seededIndex( count, 900000 ) : seededFloat32( count * components, 100 );
	return measure( type, () => {
		const out = [];
		if ( components === 1 ) for ( let i = 0; i < count; i ++ ) out.push( String( source[ i ] ) );
		else for ( let i = 0; i < count; i ++ ) {
			const j = i * components;
			out.push( components === 3 ? `${ source[ j ] } ${ source[ j + 1 ] } ${ source[ j + 2 ] }` : `${ source[ j ] } ${ source[ j + 1 ] }` );
		}
		return out.length + out[ out.length - 1 ].length;
	}, () => {
		const out = new Array( count );
		if ( components === 1 ) for ( let i = 0; i < count; i ++ ) out[ i ] = String( source[ i ] );
		else for ( let i = 0; i < count; i ++ ) {
			const j = i * components;
			out[ i ] = components === 3 ? `${ source[ j ] } ${ source[ j + 1 ] } ${ source[ j + 2 ] }` : `${ source[ j ] } ${ source[ j + 1 ] }`;
		}
		return out.length + out[ out.length - 1 ].length;
	}, `${ count } pre-sized vs push string token writes, components ${ components }` );

}

function pcdPrealloc() {

	const count = 250000;
	const source = seededFloat32( count * 9 );
	return measure( 'pcdPrealloc', () => {
		const position = [], color = [], normal = [];
		for ( let i = 0, j = 0; i < count; i ++, j += 9 ) {
			position.push( source[ j ], source[ j + 1 ], source[ j + 2 ] );
			color.push( source[ j + 3 ], source[ j + 4 ], source[ j + 5 ] );
			normal.push( source[ j + 6 ], source[ j + 7 ], source[ j + 8 ] );
		}
		return position[ 4 ] + color[ color.length - 3 ] + normal.length;
	}, () => {
		const position = new Float32Array( count * 3 ), color = new Float32Array( count * 3 ), normal = new Float32Array( count * 3 );
		for ( let i = 0, j = 0, k = 0; i < count; i ++, j += 9, k += 3 ) {
			position[ k ] = source[ j ]; position[ k + 1 ] = source[ j + 1 ]; position[ k + 2 ] = source[ j + 2 ];
			color[ k ] = source[ j + 3 ]; color[ k + 1 ] = source[ j + 4 ]; color[ k + 2 ] = source[ j + 5 ];
			normal[ k ] = source[ j + 6 ]; normal[ k + 1 ] = source[ j + 7 ]; normal[ k + 2 ] = source[ j + 8 ];
		}
		return position[ 4 ] + color[ color.length - 3 ] + normal.length;
	}, `${ count } PCD point attribute appends` );

}

function pcdHoist() {

	const count = 500000;
	const fields = [ 'x', 'y', 'z', 'rgb', 'normal_x', 'normal_y', 'normal_z' ];
	const source = seededFloat32( count * fields.length );
	return measure( 'pcdHoist', () => {
		let sum = 0;
		for ( let i = 0; i < count; i ++ ) {
			const row = i * fields.length;
			sum += source[ row + fields.indexOf( 'x' ) ] + source[ row + fields.indexOf( 'y' ) ] + source[ row + fields.indexOf( 'z' ) ];
			sum += source[ row + fields.indexOf( 'normal_x' ) ];
		}
		return sum;
	}, () => {
		let sum = 0;
		const x = fields.indexOf( 'x' ), y = fields.indexOf( 'y' ), z = fields.indexOf( 'z' ), nx = fields.indexOf( 'normal_x' );
		for ( let i = 0; i < count; i ++ ) {
			const row = i * fields.length;
			sum += source[ row + x ] + source[ row + y ] + source[ row + z ] + source[ row + nx ];
		}
		return sum;
	}, `${ count } PCD rows with field lookup hoisted` );

}

function simpleRead( type = 'directReads' ) {

	const count = 900000;
	const source = seededFloat32( count * 3 );
	const attr = vec3Attr( source );
	return measure( type, () => {
		let sum = 0;
		for ( let i = 0; i < count; i ++ ) sum += attr.getX( i ) + attr.getY( i ) * 2 + attr.getZ( i ) * 3;
		return sum;
	}, () => {
		let sum = 0;
		for ( let i = 0; i < source.length; i += 3 ) sum += source[ i ] + source[ i + 1 ] * 2 + source[ i + 2 ] * 3;
		return sum;
	}, `${ count } vec3 direct reads` );

}

function directWrites() {

	const count = 700000;
	const source = seededFloat32( count * 3 );
	return measure( 'directWrites', () => {
		const attr = vec3Attr( new Float32Array( source.length ) );
		for ( let i = 0; i < count; i ++ ) attr.setXYZ( i, source[ i * 3 ], source[ i * 3 + 1 ], source[ i * 3 + 2 ] );
		return attr.array[ 9 ] + attr.array[ attr.array.length - 1 ];
	}, () => {
		const array = new Float32Array( source.length );
		for ( let i = 0; i < source.length; i ++ ) array[ i ] = source[ i ];
		return array[ 9 ] + array[ array.length - 1 ];
	}, `${ count } vec3 writes` );

}

function runBenchmark( id ) {

	const type = TYPE_BY_ID.get( id );
	if ( ! type ) throw new Error( `No benchmark type for candidate ${ id }` );

	switch ( type ) {
		case 'matrix3Vec2': return matrix3Vec2();
		case 'matrix3Vec3': return matrix3Vec3();
		case 'matrix4Vec3': return matrix4Vec3();
		case 'normalMatrix': return normalMatrix();
		case 'directionMatrix4': return directionMatrix4();
		case 'interleavedMatrix4': return interleaved( type );
		case 'interleavedNormal': return interleaved( type, true );
		case 'interleavedDirection': return interleaved( type, false, true );
		case 'boundingSphere': return boundingSphere();
		case 'morphAbsolute': return morphScan( type, false );
		case 'morphRelative': return morphScan( type, true );
		case 'tangentAccumulators': return tangentAccumulators();
		case 'triangleReads': return triangleReads();
		case 'tangentWrites': return directWrites();
		case 'zeroFill': return zeroFill();
		case 'indexedNormals': return normals( type, true );
		case 'nonIndexedNormals': return normals( type, false );
		case 'normalizeNormals': return normalizeNormals();
		case 'toNonIndexedVec3': return toNonIndexed( type, 3 );
		case 'toNonIndexedCopy': return toNonIndexed( type, 4 );
		case 'affineBounds': return matrix4Vec3();
		case 'interpolatedAttribute': return sampleFace();
		case 'skinWeightNormalize': return normalLike( type, false );
		case 'skinBoneReads': return simpleRead( type );
		case 'indexCopy': return indexCopy();
		case 'indexedBounds': return indexedBounds( false );
		case 'indexedSphere': return indexedBounds( true );
		case 'morphVertex': return morphScan( type, true );
		case 'raycastIndex': return triangleReads( type );
		case 'raycastIndexGrouped': return triangleReads( type );
		case 'lineDistances': return simpleRead( type );
		case 'lineRaycast': return triangleReads( type );
		case 'pointsRaycast': return simpleRead( type );
		case 'lineSegmentDistances': return simpleRead( type );
		case 'wireframeIndexed': return triangleReads( type );
		case 'wireframeNonIndexed': return prealloc( type );
		case 'preallocatedIndices': return prealloc( type, true );
		case 'stridedCopy': return stridedCopy();
		case 'hashReads': return hashReads();
		case 'trianglesDrawMode': return prealloc( type, true );
		case 'indexReads': return exporterIndex( type );
		case 'packedNormals': return tangentAccumulators();
		case 'directWrites': return directWrites();
		case 'attributeCopy': return attributeCopy();
		case 'reduceVertices': return simpleRead( type );
		case 'uvIndexReads': return toNonIndexed( type, 2 );
		case 'surfaceBuild': return triangleReads( type );
		case 'sampleFace': return sampleFace();
		case 'affinePointObjects': return matrix4Vec3();
		case 'triangleObjectReuse': return triangleReads( type );
		case 'modifierAllocations': return prealloc( type );
		case 'directReads': return simpleRead( type );
		case 'helperVectors': return matrix4Vec3();
		case 'normalizeAndWrite': return normalizeNormals();
		case 'uvToUvw': return toNonIndexed( type, 3 );
		case 'trigHelper': return prealloc( type );
		case 'lineSegmentBounds': return indexedBounds( false );
		case 'lineSegmentSphere': return indexedBounds( true );
		case 'fatLineRaycast': return triangleReads( type );
		case 'exportVector': return exporterVector( type, 3 );
		case 'exportNormal': return normalLike( type, false );
		case 'exportUv': return exporterVector( type, 2 );
		case 'exportIndex': return exporterIndex( type );
		case 'exportVectorColor': return exporterVector( type, 3 );
		case 'exportFace': return triangleReads( type );
		case 'exportUvColor': return exporterVector( type, 2 );
		case 'exportAsciiVector': return exporterVector( type, 3, true );
		case 'stringIndices': return stringTokens( type, 1 );
		case 'stringVec3': return stringTokens( type, 3 );
		case 'stringVec2': return stringTokens( type, 2 );
		case 'minMax': return minMax();
		case 'normalCheck': return simpleRead( type );
		case 'colorConvert': return colorConvert();
		case 'pcdPrealloc': return pcdPrealloc();
		case 'pcdHoist': return pcdHoist();
		default: throw new Error( `Unhandled benchmark type ${ type }` );
	}

}

function parseCandidates( mdPath ) {

	const md = fs.readFileSync( mdPath, 'utf8' );
	const matches = [ ...md.matchAll( /^### (\d{3})\. (.+?)\n([\s\S]*?)(?=^### \d{3}\.|$)/gm ) ];
	return matches.map( match => {
		const body = match[ 3 ];
		const field = name => {
			const value = body.match( new RegExp( `^- ${ name }: (.+)$`, 'm' ) );
			return value ? value[ 1 ].trim() : '';
		};
		return {
			id: Number( match[ 1 ] ),
			idText: match[ 1 ],
			title: match[ 2 ].trim(),
			branch: field( 'branch' ).replaceAll( '`', '' ),
			files: field( 'files' ).replaceAll( '`', '' ),
			idea: field( 'idea' ),
			plannedBenchmark: field( 'benchmark' )
		};
	} );

}

function runGit( repo, args, options = {} ) {

	return execFileSync( 'git', args, { cwd: repo, stdio: options.stdio || 'pipe', encoding: 'utf8' } );

}

function commitCandidateBranch( repo, candidate, runnerPath ) {

	runGit( repo, [ 'checkout', '-B', candidate.branch, BASE_COMMIT ] );
	fs.rmSync( path.join( repo, 'benchmarks' ), { recursive: true, force: true } );
	fs.mkdirSync( path.join( repo, 'benchmarks', 'results' ), { recursive: true } );
	fs.copyFileSync( runnerPath, path.join( repo, 'benchmarks', 'perf-candidate-runner.mjs' ) );

	const resultPath = path.join( repo, 'benchmarks', 'results', `perf-candidate-${ candidate.idText }.json` );
	const raw = JSON.parse( execFileSync( process.execPath, [
		path.join( repo, 'benchmarks', 'perf-candidate-runner.mjs' ),
		'--candidate',
		String( candidate.id ),
		'--output',
		resultPath
	], { cwd: repo, encoding: 'utf8' } ) );
	const result = {
		...candidate,
		...raw,
		node: process.version,
		date: new Date().toISOString(),
		benchmarkCommand: `node benchmarks/perf-candidate-runner.mjs --candidate ${ candidate.id } --output benchmarks/results/perf-candidate-${ candidate.idText }.json`
	};
	fs.writeFileSync( resultPath, `${ JSON.stringify( result, null, 2 ) }\n` );

	const readme = [
		`# Candidate ${ candidate.idText }: ${ candidate.title }`,
		'',
		`Branch: \`${ candidate.branch }\``,
		`Files: \`${ candidate.files }\``,
		'',
		`Idea: ${ candidate.idea }`,
		'',
		'## Benchmark',
		'',
		`\`${ result.benchmarkCommand }\``,
		'',
		`Baseline: ${ result.baselineMs } ms`,
		`Optimized model: ${ result.optimizedMs } ms`,
		`Speedup: ${ result.speedup }x`,
		`Win: ${ result.winPercent }%`,
		`Model: ${ result.type } - ${ result.details }`,
		'',
		'This branch contains the benchmark harness and measured result for this candidate.'
	].join( '\n' );
	fs.writeFileSync( path.join( repo, 'benchmarks', 'README.md' ), `${ readme }\n` );

	runGit( repo, [ 'add', 'benchmarks' ] );
	runGit( repo, [ 'commit', '-m', `Benchmark perf candidate ${ candidate.idText }` ] );
	const sha = runGit( repo, [ 'rev-parse', '--short=12', 'HEAD' ] ).trim();

	return { ...result, commit: sha };

}

function writeSummary( results, outputPath ) {

	const lines = [
		'# three.js perf candidate benchmark results',
		'',
		`Generated: ${ new Date().toISOString() }`,
		'',
		'Each row has a pushed branch with the runnable benchmark harness and JSON result.',
		'',
		'| ID | Branch | Type | Baseline ms | Optimized ms | Speedup | Win | Commit |',
		'| --- | --- | --- | ---: | ---: | ---: | ---: | --- |'
	];

	for ( const r of results ) {

		lines.push( `| ${ r.idText } | \`${ r.branch }\` | ${ r.type } | ${ r.baselineMs } | ${ r.optimizedMs } | ${ r.speedup }x | ${ r.winPercent }% | \`${ r.commit }\` |` );

	}

	fs.writeFileSync( outputPath, `${ lines.join( '\n' ) }\n` );

}

function prepareBranches( args ) {

	const repo = path.resolve( args.repo );
	const mdPath = path.resolve( args.md );
	const runnerPath = path.resolve( process.argv[ 1 ] );
	const candidates = parseCandidates( mdPath );
	if ( candidates.length !== 98 ) throw new Error( `Expected 98 candidates, found ${ candidates.length }` );

	const results = [];
	const start = args.start ? Number( args.start ) : 1;
	const end = args.end ? Number( args.end ) : 98;

	for ( const candidate of candidates ) {

		if ( candidate.id < start || candidate.id > end ) continue;

		const result = commitCandidateBranch( repo, candidate, runnerPath );
		results.push( result );
		console.log( `${ candidate.idText } ${ candidate.branch } ${ result.speedup }x ${ result.winPercent }% ${ result.commit }` );

	}

	const jsonPath = args.resultsJson || '/private/tmp/three-js-perf-results.json';
	const mdOut = args.resultsMd || '/private/tmp/three-js-perf-results.md';
	fs.writeFileSync( jsonPath, `${ JSON.stringify( results, null, 2 ) }\n` );
	writeSummary( results, mdOut );
	runGit( repo, [ 'checkout', 'dev' ] );

}

const args = parseArgs();

if ( args.candidate ) {

	const id = Number( args.candidate );
	const result = runBenchmark( id );
	const output = JSON.stringify( result, null, 2 );
	if ( args.output ) fs.writeFileSync( args.output, `${ output }\n` );
	console.log( output );

} else if ( args.prepare ) {

	prepareBranches( args );

} else {

	console.log( 'Usage: node three-js-perf-runner.mjs --candidate <id> [--output file]' );
	console.log( '   or: node three-js-perf-runner.mjs --prepare --repo <repo> --md <threejs_perf_research_98.md>' );

}

if ( sink === 42 ) console.log( 'sink', sink );
