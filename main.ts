let knuffel = 20
let voeding = 20
let dood = 0
basic.forever(function () {
    if (dood == 0 && (voeding >= 10 && knuffel >= 10)) {
        basic.showLeds(`
            . . . . .
            . # . # .
            . . . . .
            # . . . #
            . # # # .
            `)
    }
    if (voeding < 10 && voeding > 0 || knuffel < 10 && knuffel > 0) {
        basic.showLeds(`
            . . . . .
            . # . # .
            . . . . .
            . # # # .
            # . . . #
            `)
    }
    if (knuffel <= 0 || voeding <= 0) {
        dood = 1
        basic.showLeds(`
            . . . . .
            # # . # #
            . . . . .
            # # # # #
            . . . . .
            `)
    }
})
basic.forever(function () {
    knuffel += -1
    basic.pause(1000)
})
basic.forever(function () {
    if (knuffel <= 1 && voeding <= 1) {
        if (input.buttonIsPressed(Button.A)) {
            knuffel += 5
        }
        if (input.buttonIsPressed(Button.B)) {
            voeding += 5
        }
    }
})
basic.forever(function () {
    voeding += -1
    basic.pause(1000)
})
