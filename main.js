const sketch = require("./sketch");

function loop(w) {
    while (sketch.running()) {
        sketch.update(w);
        sketch.draw(w);
    }
}

function main() {
    const world = sketch.setup();
    loop(world);
    sketch.teardown();
}

main();