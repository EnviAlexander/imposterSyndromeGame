const player = {
    gravity: 0.9,
    x: 0,
    y: 0,
    moveSpeed: 4,
    baseSpeed: 6,
    runSpeed: 8,
    width: 64,
    height: 64,
    velocityY: 0,
    jumpHeight: -22,
    onGround: false,
    sprite: new Image(),
    isListening: false,
    questionsAnswered: 0,
    score: 0,
    gabText: "",

    movement(keys, canvas, platforms) {
        //if (keys.ArrowUp) this.isListening = true;
        if (!this.isListening){
            //Running
            this.moveSpeed = keys.runPressed ? this.runSpeed : this.baseSpeed;

            // Left and Right movement
            if (keys.ArrowLeft) this.x -= this.moveSpeed;
            if (keys.ArrowRight) this.x += this.moveSpeed;
            // Jumping
            if (keys.jumpPressed && this.onGround) {
                this.velocityY = this.jumpHeight;
                this.onGround = false;
            }
            keys.jumpPressed = false;
        }

        const previousY = this.y;

        // Falling
        const previousBottom = this.y + this.height;
        this.velocityY += this.gravity;
        this.y += this.velocityY;
        this.onGround = false;

        //Collisions
        for (const platform of platforms) {
            const overlapsHotizontally = 
                this.x < platform.x + platform.width &&
                this.x + this.width > platform.x;

            const crossedPlatformTop =
                previousBottom <= platform.y &&
                this.y + this.height >= platform.y;

            const crossedPlatformBottom =
                previousY >= platform.y + platform.height &&
                this.y <= platform.height + platform.y;

            if (this.velocityY < 0 && overlapsHotizontally && crossedPlatformBottom) {
                this.y = platform.y + platform.height;
                this.velocityY = 0;
                break;
            }


            if (this.velocityY >= 0 && overlapsHotizontally && crossedPlatformTop) {
                this.y = platform.y - this.height;
                this.velocityY = 0;
                this.onGround = true;
                break;
            }
        }
        
        // Keep player in the canvas
        this.x = Math.max(0, Math.min(this.x, canvas.width - this.width));
        // Floor collision
        const floorY = canvas.height - this.height;
        if (this.y >= floorY) {
            this.y = floorY;
            this.velocityY = 0;
            this.onGround = true;
        }
    },
};

player.sprite.src = "./images/spr_player.png";

export default player;