
//const element = React.createElement('h1',{id:'title'},"Hello Coder Army");

//const element2 = React.createElement('div',null,
//     React.createElement('h1',null,"Hello"),
//     React.createElement('h2',null,"Hi"));

// JSX: Javascript XML: Look like HTML
// JSX --> React.createElement() --> React Element(JS Object) --> React DOM(HTML ELEMENT)
//   babel                            React                       ReactDOM

//<h1 id="title">Hello Coder Army</h1> --> React.createElement('h1',{id:'title'},"Hello Coder Army") --> {type:"h1",props:{id:"title"},children:"Hello Coder Army"} --> <h1 id="title"Hello Coder Army</h1>
//const element = React.createElement('h1',{id:'title'},"Hello Coder Army");

//const element = <h1 className="first" id="title">Hello Coder Army</h1>;

//console.log(element);

// Jb JSX ma multiple line ma code likta ha to () lga skta ha (jruri nhi ha)
//const element2 = (<div>
//    <h1>Hello</h1>
//    <h2>Hi</h2>
//</div>);



// React.createElement('div',null,
//     React.createElement('h1',null,"Hello Coder Army"),
//     React.createElement('h2',null,"Kaise ho")
// )

// Ek single unit hi element 3 ka andar assign ho skti ha
// ek hi root ho skta ha multiple roots nhi ho skta isiliye multiple elements ko Ek element ka andar wrap krna pdta ha


// React Element
//const element3 = (<div>
//      <h1>Hello Coder Army</h1>
//      <h2>Kaise ho</h2>
//</div>
//)



// React Component
// React Component ek function ha jo JSX return krka dega

//function App(name){

//    return (
//      <h1>Hello Coder Army {10+20}</h1>
//    );
//}

//const a = App("Nishant");

// text/element: Javascript ka expression aap iska andar likh skte hain
// {} --> Javascrip ka kisi bhi expression ko lik skta jo single value generate krka da
// Number,String,true,false,null,undefined,Array

// Number,string,array
// true false null undefined (render honge pr kuch display nhi hoga)
// Object: Error

//const age = 10;
//const isLoggedIn = true;
//const element = <h1>Hello Coder {isLoggedIn?<h2>Logged In</h2>:<h2>Kindly signIn</h2>}</h1>


//const courses = ["HTML","CSS","Javascript","React"];
//// [<li>HTML</li>,<li>CSS</li>,<li>Javascript</>,<li>React</li>]
//const element = (
//    <ul>
//        {courses.map(course=><li>{course}</li>)}
//
//    </ul>
//)
// map ek new array return krka deta ha (agar aapna ek array diya ha to map usko modify krka dega)

//const ab = {backgroundColor:"orange",color:"white"}
//const element = <h1 id="title" className="first" style={{backgroundColor:"orange",color:"white"}}>Hello Coder Army</h1>


//function App(props){
//
//    return (
//        <h1>Hello Coder Army {props.name} {props.age}</h1>
//    )
//}

// Jitna bhi arguments pass kiye jayga un sbko ek object ma wrap kr diya jayga
//{
//  name:"Nishant",
//  age: 21
//}

//const element = <App name="Nishant" age={21}></App>



function Header({name}){

    return (
        <h1>{name} Welcome to Indian Election Commision Website</h1>
    )
}
//const props = {
//    name:"Nishant"
//}
//const {name} = props;

function Main({user}){

    return (
        <>
        <h2>Hi {user.name}</h2>
        <h3>{user.age>18?"You are eligible for vote":"You are Not eligible for vote"}</h3>
        <h4>You are lived in {user.city} city</h4>
        </>
        // <h2>This is information about us</h2>
    )
}

function Footer(){

    return (
        <h3>Thanks for visiting our website</h3>
    )
}

function App(){

    return (
        <>
      <Header name ="Nishant"></Header>
      <Main user={{name:"Nishant",age:20,city:"Meerut"}}></Main>
      <Footer></Footer>
      </>
    )
}
// return krata time hume sirf single element return krana pdta ha
// fragment use kiya -> ab is code ko single unit consider krega

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(<App />)

// App()
// <App/>