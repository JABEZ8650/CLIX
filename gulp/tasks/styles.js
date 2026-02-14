const plumber = require("gulp-plumber"),
    scss = require("gulp-sass")(require("sass")),
    autoprefixer = require("gulp-autoprefixer"),
    rename = require("gulp-rename"),
    notify = require("gulp-notify"),
    stylesPATH = {
        input: "./src/sass/",
        output: "./build/css/",
    };

module.exports = function () {
    $.gulp.task("styles", () => {
        return $.gulp
            .src(stylesPATH.input + "app.sass")
            .pipe(
                plumber({
                    errorHandler: notify.onError("Error: <%= error.message %>"),
                })
            )
            .pipe(scss())
            .pipe(
                autoprefixer({
                    overrideBrowserslist: ["last 1 versions"],
                })
            )
            .pipe(rename("app.min.css"))
            .pipe($.gulp.dest(stylesPATH.output))
            .pipe($.browserSync.stream());
    });
};
