import JSX from "./4.2/JSX"
import Component from "./4.2/Component"

import UsestateHooks from "./4.3/UsestateHooks"
import UseeffectHook from "./4.3/UseeffectHook"
import UserefHook from "./4.3/UserefHook"
import { WithoutUsememohook, WithUsememohook } from "./4.3/UsememoHook"
import { WithoutUseCallbackHook, WithUseCallbackHook } from "./4.3/UsecallbackHook"
import UsereducerHook from "./4.3/UsereducerHook"

import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Home from "./4.4/Home"
import About from "./4.4/About"

import Axios from "./4.5/Axios"
import Fetch from "./4.5/Fetch"

import UserContext from "./4.6/context/user"
import ContextComponent1 from "./4.6/ContextComponent1"
import ContextComponent2 from "./4.6/ContextComponent2"
import ContextComponent3 from "./4.6/ContextComponent3"

import Counter from "./4.7/Counter"
import { Provider } from "react-redux"
import { store } from "./4.7/store"

import TestingCounter from "./4.8/TestingCounter"

function App() {
  return (
    <>
      {/* <JSX /> */}
      {/* <Component name={"Prajwal"} /> */}

      {/* <UsestateHooks /> */}
      {/* <UseeffectHook /> */}
      {/* <UserefHook /> */}
      {/* <WithoutUsememohook /> */}
      {/* <WithUsememohook /> */}
      {/* <WithoutUseCallbackHook /> */}
      {/* <WithUseCallbackHook /> */}
      {/* <UsereducerHook /> */}

      {/* <BrowserRouter>
        <nav>
          <Link to={"/"}>Home</Link>
          <Link to={"/about"}>About</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter> */}

      {/* <Axios /> */}
      {/* <Fetch /> */}

      {/* <UserContext.Provider value={{ username: "Ram" }}>
        <ContextComponent1 />
        <br />
        <ContextComponent2 />
        <br />
        <ContextComponent3 />
      </UserContext.Provider> */}

      {/* <Provider store={store}>
        <Counter />
      </Provider> */}

      <TestingCounter />
    </>
  )
}

export default App
