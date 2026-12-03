import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset, setStep } from "../features/counterSlice";

export default function Counter() {
  const { count, step } = useSelector((state) => state.counter);
  const dispatch = useDispatch();

  return (
    <section className="card">
      <h2>Counter: {count}</h2>
      <label>
        Step:
        <input
          type="number"
          min="1"
          value={step}
          onChange={(e) => dispatch(setStep(e.target.value))}
        />
      </label>
      <div className="row">
        <button onClick={() => dispatch(increment())}>+{step}</button>
        <button onClick={() => dispatch(decrement())}>-{step}</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
      </div>
    </section>
  );
}