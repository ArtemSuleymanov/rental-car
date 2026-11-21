import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Link } from "react-router-dom";
import axiosInstance from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import s from "./BookingForm.module.css";

const validationSchema = Yup.object({
  name: Yup.string().min(2, "Too short").required("Name is required"),
  date: Yup.date()
    .typeError("Choose date and time")
    .min(new Date(), "Date cannot be in the past")
    .required("Date is required"),
  comment: Yup.string().max(500, "Too long"),
});

const BookingForm = ({ carId }) => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className={s.bookingForm}>
        <h3 className={s.bookingTitle}>Book your car now</h3>
        <p className={s.bookingTxt}>
          Please <Link to="/login">log in</Link> or{" "}
          <Link to="/register">register</Link> to book this car.
        </p>
      </div>
    );
  }

  const initialValues = {
    name: user.name,
    email: user.email,
    date: "",
    comment: "",
  };

  const handleSubmit = async (values, { resetForm }) => {
    try {
      await axiosInstance.post("/bookings", {
        carId: Number(carId),
        date: values.date,
        comment: values.comment,
      });
      alert("✅ Car successfully booked! You can see it in your profile.");
      resetForm();
    } catch (err) {
      if (err.response?.status === 401) {
        alert("Your session has expired. Please log in again.");
        window.location.href = "/login";
        return;
      }
      alert(err.response?.data?.message || "Booking failed");
    }
  };

  return (
    <div className={s.bookingForm}>
      <h3 className={s.bookingTitle}>Book your car now</h3>
      <p className={s.bookingTxt}>
        Stay connected! We are always ready to help you.
      </p>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <Form>
          <div className={s.inputsContainer}>
            <div>
              <Field name="name" placeholder="Name*" className={s.inputField} />
              <ErrorMessage name="name" component="div" className={s.error} />
            </div>

            <div>
              <Field
                name="email"
                type="email"
                readOnly
                title="Booking is linked to your account email"
                className={s.inputField}
              />
            </div>

            <div>
              <Field name="date" type="datetime-local" className={s.inputField} />
              <ErrorMessage name="date" component="div" className={s.error} />
            </div>

            <div>
              <Field
                as="textarea"
                name="comment"
                placeholder="Comment"
                className={s.inputField}
              />
              <ErrorMessage name="comment" component="div" className={s.error} />
            </div>
          </div>

          <button type="submit" className={s.sendBtn}>Send</button>
        </Form>
      </Formik>
    </div>
  );
};

export default BookingForm;