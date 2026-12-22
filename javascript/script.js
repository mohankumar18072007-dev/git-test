


// condition statement
 
let age1 = 17
if(age1>=18){
    console.log('you are eligible for vote')
}

if(age1>=18){
    console.log('you are eligible for vote')
}else{
    console.log('you are not elgible for vote')
}


// check the number +ve or -ve
let number = 61
if(number >=0){
    console.log('it is +ve number')
}else{
    console.log('it is -ve number')
}
 
// check the nuumber even or odd

if(number%2===0){
    console.log('it is an even number')
}else{
    console.log('it is an odd number')
}
// assignment operator

let i = 10
console.log(i)
i +=10      //i+10
console.log(i)
i -=5
console.log(i)
i *=10
console.log(i)
i /=5
console.log(i)

// 1.your number is less than 10

let color = 'green'

if(color === 'red'){
    console.log('stop')
} else if(color === 'yellow'){
    console.log('ready')
} else if(color === 'green'){
    console.log('go')
}else
    console.log('invalid color')

    //
let useName = 'admin';
let password2 = '123';

if(useName === 'admin'){
    if(password2 === '123'){
console.log('welccome')
    }else{
        console.log('wrong password')
    }
}else{
    console.log('you can not access this page')
}

let day = 8

switch(day){
    case 1:
    console.log('Monday')
    break;
        case 2:
    console.log('Tuesday')
    break;
        case 3:
    console.log('Wendesday')
    break;
        case 4:
    console.log('Thrusday')
    break;
        case 5:
    console.log('Friday')
    break;
        case 6:
    console.log('Saturday')
    break;
        case 7:
    console.log('Sunday')
    break;
default: console.log('number is not valid')
}


