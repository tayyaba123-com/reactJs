let link1=React.createElement('h3',{className:'nav-links'},'About Me')
let link2=React.createElement('h3',{className:'nav-links'},'Portifilio')
let link3=React.createElement('h3',{className:'nav-links'},'Services')
let link4=React.createElement('h3',{className:'nav-links'},'Blog')
let link5=React.createElement('h3',{id:'right-link'},'Book a call')
let links=React.createElement('div',{id:'links'},[link1,link2,link3,link4])
let icon=React.createElement('i',{id:'rightlink-icon', className:'ri-arrow-right-up-line'},null)

let navLogo=React.createElement('img',{id:'nav-logo',src:'./navbarlogo.png'},null)
let leftPart=React.createElement('div',{id:'left-part'},[navLogo,links])
let rightPart=React.createElement('div',{id:'right-part'},[link5,icon])
        
const navbar=()=>{
   return React.createElement('div',{id:'navbar',},[leftPart,rightPart])
}

export default navbar