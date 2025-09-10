let s1 = 'Hello, world! Say hello again.'
let s2 = 'The year is 2025 and I have 3 books and 7 cats.'
let s3 = 'Programming is fun with a regular expression. '
let s4 = 'tab\ti'
let s5 = 'This   string    has     too    many   spaces.'
let s6 = 'fefe fefef  fefef fefef    feeffee'
let s7 = 'My ZIP codes are 90210 and 123456.'
let s8 = '12345'
let s9 = 'The quick brown fox.The A different fox jumps. Te'
let s10 = 'I love apple pie and a red apple a day keeps the doctor away. This is another apple.'
let s11 = 'The quick brown fox jumps over the lazy dog.'
let s12 = 'Color and colour are both valid spellings of the same word.'
let s13 = 'Call me at (555) 123-4567 or (987) 654-3210.'
let s14 = 'Just tweeted with @johndoe and @janedoe. Thanks for the help!'
let s15 = 'My email is test@example.com. Another one is info@mysite.org. This is an invalid one.'
let s16 = 'Visit my website at https://www.example.com/blog/2025/my-post.html or check out http://mysite.net.'

console.log('running...')
console.log('finding hello',s1.match(/hello/))
console.log('finding Hello',s1.match(/Hello/))
console.log('finding all Hello hello',s1.match(/Hello/ig))
console.log('all number',s2.match(/\d/g))
console.log('all number in range',s2.match(/[0-7]/g))
console.log('all number joint',s2.match(/\d+/g))
console.log('all numbers in range joint',s2.match(/[0-7]+/g))
console.log('all number in range',s3.match(/[a,e,i,o,u]/ig))
console.log('space',s3.match(/ /g))
console.log('space',s4.match(/\t/g))
console.log('*',s5.match(/a*/g))
console.log(s6.replace(/[\t,\n,\r, ]+/g,' '))
console.log(s5.replace(/[\t,\n,\r, ]+/g,' '))
console.log(s7.match(/\d{5}/g))
console.log(s8.match(/\b\d{5}\b/g))
console.log((/^\d{5}$/g).test(s8))
console.log(s9.match(/^The/g))
console.log(s10.match(/apple/gi))
console.log(s11.match(/\b[A-Za-z]{3}\b/gi))
console.log(s12.match(/color|colour/gi))
console.log(s12.match(/colou?r/gi))
console.log(s13.match(/\(\d{3}\)/gi))
console.log(s14.replace((/@[a-z]+/gi),'____'))
console.log(s15.match(/\b[a-z]+@[a-z]+\.(com|org)\b/gi))
console.log(s16.match(/(https?):\/\/+(?:www\.)?(\w+).(com|net)(?:\/w{7})?/gi))