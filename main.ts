radio.setGroup(6)
basic.forever(function () {
    if (input.acceleration(Dimension.X) >= 200) {
        radio.sendString("derecha")
        basic.showArrow(ArrowNames.East)
    }
    if (input.acceleration(Dimension.X) <= -200) {
        radio.sendString("izquierda")
        basic.showArrow(ArrowNames.West)
    }
    if (input.acceleration(Dimension.Y) >= 200) {
        radio.sendString("atras")
        basic.showArrow(ArrowNames.South)
    }
    if (input.acceleration(Dimension.Y) <= -200) {
        radio.sendString("adelante")
        basic.showArrow(ArrowNames.North)
    }
})
