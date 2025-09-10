let num = Number(prompt("enter a number"))
console.log(num)
let predict = Math.round(num/2)
let precision = 0.0001
let prev_pred
let i=0
do{
    prev_pred = predict
    predict = 1/2*(predict + (num/predict))
    console.log(predict)
    console.log('iteration count',i)
    i++
}while(Math.abs(prev_pred-predict)>0.0001)