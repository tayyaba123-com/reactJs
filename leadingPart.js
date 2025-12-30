let topText=React.createElement('p',{id:'top-text'},'Product Designer')
let bottomText=React.createElement('p',{id:'bottom-text'},'2024')
let middleLine=React.createElement('div',{id:'middle-line'},null)

//vertical text
let verticalTextBox=React.createElement('div',{id:'vertical-text'},[topText,middleLine,bottomText])


// works part
let h3_1= React.createElement('p',{id:'number'},React.createElement('sup', {id:'plus'}, '+'), '200');
let p_1=React.createElement('p',{id:'para'},'project compaleted')

let project=React.createElement('div',{id:'project'},[h3_1,p_1])




let h3_2= React.createElement('p',{id:'number'},React.createElement('sup', {id:'plus'}, '+'), '50');
let p_2=React.createElement('p',{id:'para'},'Startup worked')

let stratup=React.createElement('div',{id:'project'},[h3_2,p_2])



let work=React.createElement('div',{id:'works'},[project,stratup])

//greeting part
let  heading=React.createElement('h5',{id:'hello'},'Hello')
let p=React.createElement('p',{id:'discription'},'----It is D.Nova a desiger wizred.')

let greatingPart=React.createElement('div',{id:'greeting-part'},[heading,p])

//scroll text
let h5=React.createElement('h5',{id:'scroll-heading'},'Scroll down')
let icon=React.createElement('i',{id:'scroll-icon', className:'ri-arrow-down-line'},null)
let scrollPart=React.createElement('div',{id:'scroll'},[h5,icon])


//middle inside left part

let leftMiddle=React.createElement('div',{id:'left-middle-pat'},[work,greatingPart,scrollPart])

//left part 
let leftPart=React.createElement('div',{id:'left-part'},[verticalTextBox,leftMiddle])

//right part
let img=React.createElement('img',{id:'man-img',src:'./leadingpage-img.png'},null)
let rightPart=React.createElement('div',{id:'right-part'},img)





//leadding part
const leadingPart=()=> React.createElement('div',{id:'leading-page'},[leftPart,rightPart])

export default leadingPart