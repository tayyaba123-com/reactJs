import leadingPart from './leadingPart.js';
import navbar from './navbar.js'
   
   const parent=()=>  React.createElement('div',{id:'main'},[navbar(),leadingPart()])

   export default parent