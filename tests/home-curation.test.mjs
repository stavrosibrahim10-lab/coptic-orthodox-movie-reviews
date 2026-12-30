import test from 'node:test';
import assert from 'node:assert/strict';
import {eligible,mostPopularRecentMovie,newestReleases,showChristmasPromotion} from '../public/home-curation.js';

const now=new Date('2026-12-30T18:00:00Z');
const approved=(id,publishedAt,extra={})=>({
  id,title:'Film '+id,year:2026,reviewType:'published',editorialStatus:'published',
  theologicalApproval:'approved',verdict:'neutral',publishedAt,...extra
});

test('homepage spotlight picks the most-read film among reviews published in the last 90 days',()=>{
  const movies=[
    approved('recent-popular','2026-12-02T12:00:00Z'),
    approved('recent-newer','2026-12-20T12:00:00Z'),
    approved('old-popular','2026-04-01T12:00:00Z'),
    {...approved('draft','2026-12-29T12:00:00Z'),reviewType:'seed'}
  ];
  const popularity=[
    {movieId:'old-popular',readers:100},
    {movieId:'recent-popular',readers:18},
    {movieId:'recent-newer',readers:7}
  ];
  const result=mostPopularRecentMovie(movies,popularity,now);
  assert.equal(result.movie.id,'recent-popular');
  assert.equal(result.basis,'popular');
  assert.equal(result.readers,18);
});

test('a tie in reader activity is resolved in favor of the newer published review',()=>{
  const movies=[
    approved('earlier','2026-12-02T12:00:00Z'),
    approved('later','2026-12-18T12:00:00Z')
  ];
  const result=mostPopularRecentMovie(movies,[
    {movieId:'earlier',readers:12},
    {movieId:'later',readers:12}
  ],now);
  assert.equal(result.movie.id,'later');
  assert.equal(result.basis,'popular');
});

test('when no recent review reaches the readership threshold, choose the newest approved review',()=>{
  const movies=[
    approved('older','2026-12-02T12:00:00Z'),
    approved('newer','2026-12-18T12:00:00Z'),
    {...approved('pending','2026-12-29T12:00:00Z'),theologicalApproval:'pending'},
    {...approved('unpublished','2026-12-28T12:00:00Z'),editorialStatus:'draft'}
  ];
  const result=mostPopularRecentMovie(movies,[
    {movieId:'older',readers:2},
    {movieId:'newer',readers:1}
  ],now);
  assert.equal(result.movie.id,'newer');
  assert.equal(result.basis,'latest');
  assert.equal(result.readers,0);
});

test('when no reviews were published in the last 90 days, fall back to the newest approved review',()=>{
  const movies=[
    approved('older','2026-05-01T12:00:00Z'),
    approved('newer','2026-06-01T12:00:00Z')
  ];
  const result=mostPopularRecentMovie(movies,[
    {movieId:'older',readers:20}
  ],now);
  assert.equal(result.movie.id,'newer');
  assert.equal(result.basis,'latest');
  assert.equal(result.readers,0);
});

test('drafts, unapproved reviews, invalid dates, and future reviews are never selected',()=>{
  const movies=[
    {...approved('seed','2026-12-10T12:00:00Z'),reviewType:'seed'},
    {...approved('pending','2026-12-11T12:00:00Z'),theologicalApproval:'pending'},
    {...approved('draft','2026-12-12T12:00:00Z'),editorialStatus:'draft'},
    approved('invalid','not-a-date'),
    approved('future','2027-01-01T12:00:00Z')
  ];
  assert.equal(mostPopularRecentMovie(movies,[{movieId:'seed',readers:100}],now),null);
  assert.equal(eligible(movies[0]),false);
});

test('release dates use Eastern days, keep only the four newest available releases, and exclude future films',()=>{
  const films=[
    {...approved('a','2026-11-01T12:00:00Z'),title:'Avengers: Doomsday',releaseDate:'2026-12-18'},
    {...approved('b','2026-11-01T12:00:00Z'),title:'Zero A.D.: The Birth of Christ',releaseDate:'2026-12-11'},
    {...approved('c','2026-11-01T12:00:00Z'),title:'The Man with the Bag',releaseDate:'2026-12-02'},
    {...approved('d','2026-11-01T12:00:00Z'),title:'The Cat in the Hat',releaseDate:'2026-11-06'},
    {...approved('e','2026-11-01T12:00:00Z'),title:'Future Film',releaseDate:'2027-01-01'},
    {...approved('f','2026-11-01T12:00:00Z'),title:'Invalid Date',releaseDate:'2026-02-30'}
  ];
  assert.deepEqual(newestReleases(films,now).map(movie=>movie.id),['a','b','c','d']);
});

test('Christmas promotion uses the Eastern date cutoff',()=>{
  assert.equal(showChristmasPromotion(new Date('2027-01-10T16:00:00Z')),true);
  assert.equal(showChristmasPromotion(new Date('2027-01-11T16:00:00Z')),false);
});
