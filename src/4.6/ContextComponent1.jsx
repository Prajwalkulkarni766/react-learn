import { useContext } from "react"
import UserContext from "./context/user"

export default function ContextComponent1() {

  const { username } = useContext(UserContext)

  return (
    <>
      <label>This is context component 1</label>
      <label>{username}</label>
    </>
  )
}