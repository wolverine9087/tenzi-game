export default function Dice(props) {
    return (
          <button className={props.frozen ? "frozen" : "dice"} key={props.key} onClick={props.onClick}>
            {props.value}
          </button>
    )
}