


function xyz() {
    gsap.registerPlugin(ScrollTrigger);

    const locoScroll = new LocomotiveScroll({
      el: document.querySelector(".main"),
      smooth: true
    });
    locoScroll.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy(".main", {
      scrollTop(value) {
        return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
      },
      getBoundingClientRect() {
        return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
      },
      pinType: document.querySelector(".main").style.transform ? "transform" : "fixed"
    });

   var box= document.querySelectorAll(".box")
   box.forEach(function(val){
val.addEventListener("mouseenter", function() {
  var att = val.getAttribute("data-image"); 
  csr.style.width = "200px";
  csr.style.height = "150px";
  csr.style.borderRadius = "0"; 
  csr.style.backgroundImage = `url('${att}')`; 
});
val.addEventListener("mouseleave",function(){
  val.style.backgroundColor="transparent"
  csr.style.width="20px"
  csr.style.height="20px"
  csr.style.boderRadius="50%"
  csr.style.backgroundImage=`none`
})
   })
   
    var tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".page1 h1",
           scroller:".main",
            
            start: "top 100px", 
            end: "top 0",  
            scrub: 2,
        }
    });
    
  
    tl.to(".page1 h1", {
        x: -100,
    }, "anim"); 

    tl.to(".page1 h2", {
        x: 100
    }, "anim");
    tl.to(".page1 video",{
      width:"90%"
    },"anim")
      
    var tl2 = gsap.timeline({
        scrollTrigger: {
            trigger: ".page1 h1",
           scroller:".main",
            
            start: "top -800px", 
            end: "top -400",  
            scrub: 2,
        }
    })
   tl2 .to(".main",{
      backgroundColor:"#fff"
    })
var tl3= gsap.timeline({
        scrollTrigger: {
            trigger: ".page1 h1",
           scroller:".main",
            
            start: "top -350%px", 
            end: "top -380%",  
            scrub: 2,
        }
    })
    tl3.to(".main",{
      backgroundColor:"#0F0D0D"
    })

    
    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
    ScrollTrigger.refresh();
}
var csr =document.querySelector(".cursor")
  var main= document.querySelector(".main")
  document.addEventListener("mousemove",function(dets){
    csr.style.left=dets.x+20+"px"
    csr.style.top=dets.y+20+"px"
  })
    
xyz();


 

 
