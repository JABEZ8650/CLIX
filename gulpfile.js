"use strict";

global.$ = {
    path: {
        task: require("./gulp/path/tasks.js"),
    },
    gulp: require("gulp"),
    browserSync: require("browser-sync").create(),
    del: require("del"),
};

$.path.task.forEach(function (taskPath) {
    require(taskPath)();
});

$.gulp.task(
    "dev",
    $.gulp.series(
        "clean",
        $.gulp.parallel(
            "pug",
            "copy:img",
            "copy:fonts",
            "copy:lib",
            "copy:modules",
            "styles",
            "js"
        )
    )
);

$.gulp.task("default", $.gulp.series("dev", $.gulp.parallel("watch", "serve")));
