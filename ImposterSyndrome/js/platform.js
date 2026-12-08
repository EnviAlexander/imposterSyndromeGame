class Platform {
    x = {}
    y = {}
    width = 128
    height = 40
    sprite = new Image()

    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.sprite.src = "./images/spr_platform.png";
    }
}

export default Platform;