module.exports = function () {
    $.gulp.task("copy:img", () => {
        return $.gulp
            .src("./src/images/**/*")
            .pipe($.gulp.dest("./build/images/"));
    });

    $.gulp.task("copy:fonts", () => {
        return $.gulp.src("./src/fonts/*").pipe($.gulp.dest("./build/fonts/"));
    });

    $.gulp.task("copy:lib", () => {
        return $.gulp
            .src("./src/js/lib/*")
            .pipe($.gulp.dest("./build/js/lib/"));
    });

    $.gulp.task("copy:modules", () => {
        return $.gulp
            .src("./src/js/modules/*")
            .pipe($.gulp.dest("./build/js/modules/"));
    });
};
