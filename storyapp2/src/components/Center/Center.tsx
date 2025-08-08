import './center.css'

const Center = (props:any) => {
  return (
    <div className="center">{props.children ? props.children : "my default"}</div>
  )
}

export default Center