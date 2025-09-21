import { useContext } from "react"
import UserContext from "./context/user"

export default function ContextComponent2() {

  const { username } = useContext(UserContext)

  return (
    <>
      <label>This is context component 2</label>
      <label>{username}</label>
    </>
  )
}