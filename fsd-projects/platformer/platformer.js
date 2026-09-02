$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(-50, canvas.height - 10, canvas.width + 100, 200, "rgb(118, 0, 233)"); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
    toggleGrid();


    // TODO 2 - Create Platforms
    //createPlatform(x, y, width, height, "color")
    createPlatform(500, 600, 70, 290);
    createPlatform(300, 700, 70, 70);
    createPlatform(400, 650, 70, 100);
    createPlatform(700, 500, 300, 50);
    createPlatform(500, 375, 70, 70);



    // TODO 3 - Create Collectables
    //createCollectable(type, x, y, gravity, bounce)
    createCollectable("diamond", 900, 450, 0.5, 0.7);
    createCollectable("diamond", 1300, 700, 0.5, 0.7);
    createCollectable("diamond", 300, 500, 0.5, 0.7);
    
    // TODO 4 - Create Cannons
    //createCannon(side, position, delay)
    createCannon("bottom", 600, 600);
    createCannon("right", 700, 600);
    createCannon("top", 100, 600);
    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});
