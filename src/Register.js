import { useState } from "react";

function Register() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    if (!form.firstName) newErrors.firstName = "First name required";
    if (!form.lastName) newErrors.lastName = "Last name required";

    if (!form.email) {
      newErrors.email = "Email required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email";
    }

    if (!form.password) newErrors.password = "Password required";

    if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      setSuccess("Registration successful!");
      setErrors({});
    } else {
      setErrors(validationErrors);
      setSuccess("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>

      <input name="firstName" placeholder="First Name" onChange={handleChange} />
      <p>{errors.firstName}</p>

      <input name="lastName" placeholder="Last Name" onChange={handleChange} />
      <p>{errors.lastName}</p>

      <input name="email" placeholder="Email" onChange={handleChange} />
      <p>{errors.email}</p>

      <input type="password" name="password" placeholder="Password" onChange={handleChange} />
      <p>{errors.password}</p>

      <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} />
      <p>{errors.confirmPassword}</p>

      <button type="submit">Submit</button>

      <h3 style={{ color: "green" }}>{success}</h3>
    </form>
  );
}

export default Register;