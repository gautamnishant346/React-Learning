//attributes = {
//    className:"element",
//    id:"first",
//      style:{
//       fontSize:"30px",
//       background:"orange",
//       color:"white"
//    }
//}
//
//element = {
//    tag:"h1",
//    textContent:"Hello Coder Army",
//    className:"element",
//    id:"first",
//     style:{
//       fontSize:"30px",
//       background:"orange",
//       color:"white"
//      } 
//}

// Object.assign
// Jb ek object ki property ko dusra object ki property ma copy krna ho Object.assign

// function createElement(tag,attributes,children){

//     const element = document.createElement(tag);
//     element.textContent = children;
    
//     for(const key in attributes){
//         if(key==='style'){
//             Object.assign(element.style,attributes.style);
//         }
//         else{
//           element[key] = attributes[key];
//         }
//     }

//     return element;
// }

// const element1 = createElement("h1",{className:"element",id:"first",style:{fontSize:"30px",background:"orange",color:"white"}},"Hello Coder Army");
// const element2 = createElement("h2",{className:"element1",id:"second",style:{fontSize:"20px",background:"pink",color:"green"}},"Hello Nishant Bhai")
// //console.log(element1);


// create a h1 element using js

//const element1 = document.createElement('h1');
//element1.textContent = "Hello Coder Army";
//element1.className = 'element';
//element1.id = 'first';


//const element2 = document.createElement('h2');
//element2.textContent = "Strike is launched";
//element2.className = 'element';
//element2.id = 'second';
//element2.style.fontSize = "30px";
//element2.style.backgroundColor = "pink";
//element2.style.color = "green"

// React is a javascript library
// React javascript ka hi object hota ha

/*
 React's Job: The "what"-its job is only to describe what the UI should look like.
 it doesn't create DOM elements. It creates lightweight javascript objects that act
 as blueprints.
 -> React sirf object create krta ha koi bhi DOM element create nhi krta

 ReactDOM's Job: The "How"-This is the render. its job is to take the blueprint from
 React and actually build the UI for a specific platform (in this case,a web browser's
 DOM.)
*/

// custom React

// const React = {
//      createElement: function(tag,attributes,children){

//     const element = document.createElement(tag);
//     element.textContent = children;
    
//     for(const key in attributes){
//         if(key==='style'){
//             Object.assign(element.style,attributes.style);
//         }
//         else{
//           element[key] = attributes[key];
//         }
//     }

//     return element;
//     }
// }
// const ReactDOM = {
//     render: function(child,parent){
//         parent.append(child);
//     }
// }



const element1 = React.createElement("h1",{className:"element",id:"first",style:{fontSize:"30px",background:"orange",color:"white"}},"Hello Coder Army");
const element2 = React.createElement("h2",{className:"element1",id:"second",style:{fontSize:"20px",background:"pink",color:"green"}},"Hello Nishant Bhai");
//console.log(element1);

const div = React.createElement('div',null,element1,element2,"Hello Coders");

// latest syntax
// main container to render react elements
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(div);

//const root = document.getElementById('root');
//ReactDOM.render(element1,root);
//ReactDOM.render(element2,root);