// at the time of development it is rendered twice but at production it is rendered once.

import { useEffect } from "react";

export default function UseeffectHook() {

  useEffect(() => {
    console.log("useeffect called");
  }, [])

  return (
    <>
      this is useeffect hook example code
    </>
  )
}