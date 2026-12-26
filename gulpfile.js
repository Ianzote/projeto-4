const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const imagemin = require('gulp-imagemin');
const uglify = require('gulp-uglify');

function compilaSass() {
  return gulp.src('./src/styles/*.scss')
    .pipe(sass({ outputStyle: 'compressed' }))
    .pipe(gulp.dest('./dist/css'));
}

function comprimeImagens() {
  return gulp.src('./src/images/**/*', { encoding: false })
    .pipe(imagemin())
    .pipe(gulp.dest('./dist/images'));
}

function comprimeJs() {
  return gulp.src('./src/scripts/*.js')
    .pipe(uglify())
    .pipe(gulp.dest('./dist/js'));
}

exports.default = gulp.parallel(compilaSass, comprimeImagens, comprimeJs);
exports.watch = function () {
  gulp.watch('./src/styles/*.scss', gulp.parallel(compilaSass));
  gulp.watch('./src/scripts/*.js', gulp.parallel(comprimeJs));
};
