import { useContext } from "react"
import UserContext from "./context/user"

export default function ContextComponent3() {

  const { username } = useContext(UserContext)

  return (
    <>
      <label>This is context component 3</label>
      <label>{username}</label>
    </>
  )
}