let lasty = window.scrollY
let fi = document.querySelector('.following_icons')

let load_icon = document.querySelectorAll('.loading_icon')
let after_load = document.querySelectorAll('.after_load_icon')
let video_icons = document.querySelectorAll('.homes')
let scrollbar = document.querySelector('.scroll_withjs')
let vi = document.querySelectorAll('.video_icons')
let hicon = document.querySelector('.hes_icon')
let key = -1
let py = 0


console.log('type vi',typeof(vi))

//set for mobile
function scrollfunc() {
    // console.log("window.scrollY",window.scrollY)
    // console.log("scrollY",scrollY)
    // console.log("window.innerHeight",window.innerHeight)
    // console.log("document.documentElement.scrollHeight",document.documentElement.scrollHeight)
    if (scrollY > lasty) {
        // console.log(1)
        fi.style.display = 'none'
    }
    else {
        // console.log(2)
        fi.style.display = ''
    }
    if (scrollY + window.innerHeight >= document.documentElement.scrollHeight) {
        // console.log(3)
        fi.style.display = ''
    }

    lasty = window.scrollY
}


//both
window.addEventListener('load', () => {
    for (let i = 0; i < load_icon.length; i++) {
        load_icon[i].style.display = 'inline'
        after_load[i].style.display = 'none'
        video_icons[i].addEventListener('click', () => {
            for (let i = 0; i < load_icon.length; i++) {
                load_icon[i].style.display = ''
                after_load[i].style.display = ''
            }
            video_icons
        })
    }
})

checkscreensize()

function scrollcheck() {

    // console.log('curret y',scrollY,'past y',py)
    if (key === 1) {
        if(scrollY>10)
        {
         vi.forEach(element => 
            {
                let sl = Math.max(0.4,1-(scrollY/100)*(1-0.4))
                let tl = Math.max(-3,(scrollY/100)*-3)
                element.style.transform = `scale(${sl}) translate(${tl}px)`
                element.style.opacity = 1 - scrollY/100*1
                element.style.position = 'relative'
                let cchild = element.children
                // console.log('cchild',typeof(cchild))
                if(sl==0.4)
                {
                     for(i=0;i<cchild.length;i++)
                     {
                        // console.log(cchild[i])
                        cchild[i].style.position = 'absolute'
                     } 
                }         
            })
        }
        else
        {
            vi.forEach(element => 
            {
                element.style.transform = ''
                element.style.opacity = ''
                element.style.position = ''
                let cchild = element.children
                // console.log('cchild',typeof(cchild))
                for(i=0;i<cchild.length;i++)
                {
                    // console.log(cchild[i])
                    cchild[i].style.position = ''
                }
            }); 
        }
        // console.log('y scroll', scrollY)
        // console.log('y of scroll bar', scrollbar.getBoundingClientRect().y)
        let klc = 0
        // console.log(py<=scrollY)
        if ((scrollbar.getBoundingClientRect().y) <= 0 && py<=scrollY) 
        {
            klc++
            console.log('reached')
            scrollbar.style.position = 'fixed'
            scrollbar.style.width = '100%'
            scrollbar.style.zIndex = 100
            scrollbar.style.top = 0           
            hicon.style.paddingTop = '14px'}
        else if(scrollY==0)
        {
            console.log('reverted')
            scrollbar.style.position = ''
            scrollbar.style.width = ''
            scrollbar.style.zIndex = ''
            scrollbar.style.top = ''   
            hicon.style.paddingTop = ''
        }
        py=scrollY
    }
}

function checkscreensize() {
    if (window.matchMedia('(max-width:767px)').matches) {
        key = 1
        console.log('mobilez')
        scrollcheck()
        window.addEventListener('scroll', scrollfunc)
    }
    else if (window.matchMedia('(max-width:1023px)').matches) {
        key = 2
        console.log('hello')
    }
    else if (window.matchMedia('(min-width:1024px)').matches) {
        key = 3
        console.log('w')
    }
}

window.addEventListener('resize', () => {
    console.log('change')
    checkscreensize()
})

window.addEventListener('scroll', scrollcheck)