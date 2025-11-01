// import { useState,useEffect } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import Prism from "prismjs"
// import "prismjs/themes/prism-tomorrow.css"
// import './App.css'
// import Markdown from "react-markdown"
// import Editor from "react-simple-code-editor"
// import axios from 'axios'//package to send the data from frontend to backend
// function App() {
//   useEffect(()=>{
//     Prism.highlightAll();},[]
//   )

//   async function reviewCode(){
//     const response = await axios.post('http://localhost:3000/ai/get-review',{ code })
//     // console.log(response.data);
//     setReview(response.data)
    
//   }
//   const [code,setCode] = useState(`function sum(){
// return 1+1;}`)
//   return (
//     <>
//       <main>
//         <div className="left">
//           <div className="code">
//             {/* <pre>
//               <code className="language-javascript">
//                   {}
//               </code>
//             </pre> */}
//             <Editor
//             value={code}
//             onValueChange={code=>setCode(code)}
//             highlight={code=>Prism.highlight(code,Prism.languages.javascript,"javascript")}
//             padding={10}
//             style={{
//               fontFamily: '"Fira code","Fira Mono",monospace',
//               fontSize:12,
//               backgroundColor:"#222121ff",
//               border:"1px solid #ddd",
//               borderRadius:"5px",
//               height:"100%",
//               width:"100%"
//             }}
//             />
//           </div>
//           <div 
//           className="review"
//           onClick={reviewCode}
//           >Review</div>
//         </div>
//         <div className="right">
//           <Markdown>{review}</Markdown>
//         </div>
//       </main>
//     </>
//   )
// }


// export default App
import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Prism from "prismjs"
//import "prismjs/themes/prism-tomorrow.css"
import "prismjs/themes/prism-okaidia.css";
import './App.css'
import Markdown from "react-markdown"
import Editor from "react-simple-code-editor"
import axios from 'axios' // package to send the data from frontend to backend

function App() {
  useEffect(() => {
    Prism.highlightAll();
  }, []);

  async function reviewCode() {
    try {
      const response = await axios.post('http://localhost:3000/ai/get-review', { code })
      setReview(response.data)
    } catch (error) {
      console.error("Error fetching review:", error)
      setReview("❌ Failed to fetch review. Check backend logs.")
    }
  }

  const [code, setCode] = useState(`Write Your code here`)
  const [review, setReview] = useState("") // ✅ added missing state

  return (
    <>
      <main>
        <div className="left">
          <div className="code">
            <Editor
              value={code}
              onValueChange={code => setCode(code)}
              highlight={code => Prism.highlight(code, Prism.languages.javascript, "javascript")}
              padding={10}
              style={{
                fontFamily: '"Fira code","Fira Mono",monospace',
                fontSize: 12,
                backgroundColor: "#222121",
                color: "#f8f8f2",
                border: "1px solid #ddd",
                borderRadius: "5px",
                height: "100%",
                width: "100%"
              }}
            />
          </div>
          <div
            className="review"
            onClick={reviewCode}
          >Review</div>
        </div>
        <div className="right">
          <Markdown>{review}</Markdown>
        </div>
      </main>
    </>
  )
}

export default App
