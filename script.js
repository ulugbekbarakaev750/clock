let sec = document.querySelector('.sec')
let min = document.querySelector('.min')
let hour = document.querySelector('.hour')
let hoursNumber = document.querySelector('.hoursNumber')
let minutesNumber = document.querySelector('.minutesNumber')

function clock() {
    let time = new Date()
    let hours = time.getHours() * 30
    let minutes = time.getMinutes() * 6
    let seconds = time.getSeconds() * 6

    sec.style.transform = `rotate(${seconds}deg)`
    min.style.transform = `rotate(${minutes}deg)`
    hour.style.transform = `rotate(${hours}deg)`
    
    hoursNumber.innerHTML = time.getHours() < 10 ? '0' + time.getHours() : time.getHours()
    minutesNumber.innerHTML = time.getMinutes() < 10 ? '0' + time.getMinutes() : time.getMinutes()
    
    setTimeout(() => clock(), 1000)
}
clock()