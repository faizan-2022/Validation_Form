import { countryCodes, dummyUser } from "../data";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";

// 🚨🚨 Kindly check the credentials in src/data.js file for successfull login 🚨🚨

const validationSchema = Yup.object({
  fullName: Yup.string().required("Full name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string().required("Phone number is required"),
  password: Yup.string().min(6).required("Password is required"),
});

const Home = () => {
  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      phoneCode: "+92",
      phone: "",
      password: "",
    },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      const { fullName, email, phone, password } = values;

      // Dummy login check
      if (
        fullName === dummyUser.fullName &&
        phone === dummyUser.phone &&
        email === dummyUser.email &&
        password === dummyUser.password
      ) {
        toast.success("Login successful 🎉");
      } else {
        toast.error("Invalid credentials ❌");
      }

      resetForm();
    },
  });

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-6 sm:p-8">

        {/* HEADING */}
        <h1 className="text-center text-2xl font-extrabold text-orange-500 mb-6">
          Validation Form
        </h1>

        <form onSubmit={formik.handleSubmit} className="space-y-4">

          {/* FULL NAME */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              name="fullName"
              value={formik.values.fullName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              type="text"
              placeholder="Enter your full name"
              className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            {formik.touched.fullName && formik.errors.fullName && (
              <p className="text-red-500 text-sm">{formik.errors.fullName}</p>
            )}
          </div>

          {/* EMAIL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-sm">{formik.errors.email}</p>
            )}
          </div>

          {/* PHONE */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>

            <div className="flex gap-2">
              <select
                name="phoneCode"
                value={formik.values.phoneCode}
                onChange={formik.handleChange}
                className="w-2/5 px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                {countryCodes.map((item, index) => (
                  <option key={index} value={item.code}>
                    {item.flag} {item.code}
                  </option>
                ))}
              </select>

              <input
                name="phone"
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                type="tel"
                placeholder="1234567890"
                className="w-3/5 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            {formik.touched.phone && formik.errors.phone && (
              <p className="text-red-500 text-sm">{formik.errors.phone}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 text-sm">{formik.errors.password}</p>
            )}
          </div>

          {/* SUBMIT BUTTON*/}
          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 rounded-xl transition"
          >
            Submit
          </button>

        </form>
      </div>
    </section>
  );
};

export default Home;