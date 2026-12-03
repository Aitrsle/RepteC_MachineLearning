radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber > numeroPropi) {
        basic.showIcon(IconNames.Sad)
    } else if (receivedNumber < numeroPropi) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Asleep)
    }
})
input.onButtonPressed(Button.A, function () {
    radio.sendString("Hola! Hi ha algu a la Terra?")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
input.onButtonPressed(Button.B, function () {
    numeroPropi = randint(1, 6)
    basic.showNumber(numeroPropi)
    radio.sendNumber(numeroPropi)
})
let numeroPropi = 0
radio.setGroup(1)
