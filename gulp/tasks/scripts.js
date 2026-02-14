const babel = require("gulp-babel"),
    scriptsPATH = {
        input: "./src/js/",
        output: "./build/js/",
    };

module.exports = function () {
    $.gulp.task("js", () => {
        return $.gulp
            .src([scriptsPATH.input + "*.js"])
            .pipe(
                babel({
                    presets: ["@babel/env"],
                })
            )
            .pipe($.gulp.dest(scriptsPATH.output))
            .pipe(
                $.browserSync.reload({
                    stream: true,
                })
            );
    });
};
