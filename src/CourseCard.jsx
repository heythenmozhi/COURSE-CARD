import "./App.css";

function CourseCard(props) {
  const handlePayment = () => {
    alert(`Payment Successful! Amount: ₹${props.fee}`);
  };
  return (

    <div className="card">
      <img
        src={props.image}
        alt={props.title}
        className="course-image"
      />

      <h2>{props.title}</h2>

      <p><strong>Instructor:</strong> {props.instructor}</p>
      <p><strong>Duration:</strong> {props.duration}</p>
      <p><strong>Rating:</strong> {props.rating}</p>
      <p><strong>Course Fee:</strong> ₹{props.fee}</p>
      <button onClick={handlePayment}>Buy Now</button>
    </div>
  );
}

export default CourseCard;

