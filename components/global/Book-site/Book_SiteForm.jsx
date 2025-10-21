"use client";

import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";

const Book_Site_Form = ({ show, onClose }) => {
  // const [enquiryType, setEnquiryType] = useState("");

  const formRef = useRef();

  // Field states
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [locationType, setLocationType] = useState(""); // ✅ NEW
  const [sectorType, setSectorType] = useState("");
  const [date, setDate] = useState("");
  // Error states
  const [errors, setErrors] = useState({
    date: "",
    name: "",
    phone: "",
    organisation: "",
    email: "",
    message: "",
    locationType: "",
    sectorType: "",
  });

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const alpha_allwd = /^[A-Za-z ]+$/;
  const phoneRegex = /^([+][9][1]|[9][1]|[0]){0,1}([7-9]{1})([0-9]{9})$/;
  const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

  // --- Validate the whole form on submit ---
  const validateForm = () => {
    const newErrors = {};

    if (!date) newErrors.date = "Please Enter date";

    if (!name) newErrors.name = "Please Enter Full Name";
    else if (!alpha_allwd.test(name)) newErrors.name = "Letters and space only";

    if (!phone) newErrors.phone = "Please Enter Phone No";
    else if (!phoneRegex.test(phone))
      newErrors.phone = "Please Enter Valid Phone No";

    if (!organisation) newErrors.organisation = "Please Enter Organisation";

    if (!email) newErrors.email = "Please Enter Email Address";
    else if (!emailRegex.test(email))
      newErrors.email = "Please Enter Valid Email Address";

    if (!message) newErrors.message = "Please Enter Message";
    else if (!alpha_allwd.test(message))
      newErrors.message = "Letters and space only";

    if (!locationType) newErrors.locationType = "Please Select Location";

    if (!sectorType) newErrors.sectorType = "Please Select Sector";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // --- Real-time validation on typing ---
  const handleChange = (field) => (e) => {
    const value = e.target.value;

    switch (field) {
      case "date":
        setDate(value);
        if (!value)
          setErrors((prev) => ({
            ...prev,
            date: "Please Enter date",
          }));
        else setErrors((prev) => ({ ...prev, date: "" }));
        break;

      case "name":
        setName(value);
        if (!value)
          setErrors((prev) => ({ ...prev, name: "Please Enter Full Name" }));
        else if (!alpha_allwd.test(value))
          setErrors((prev) => ({ ...prev, name: "Letters and space only" }));
        else setErrors((prev) => ({ ...prev, name: "" }));
        break;

      case "phone":
        setPhone(value);
        if (!value)
          setErrors((prev) => ({ ...prev, phone: "Please Enter Phone No" }));
        else if (!phoneRegex.test(value))
          setErrors((prev) => ({
            ...prev,
            phone: "Please Enter Valid Phone No",
          }));
        else setErrors((prev) => ({ ...prev, phone: "" }));
        break;

      case "organisation":
        setOrganisation(value);
        if (!value)
          setErrors((prev) => ({
            ...prev,
            organisation: "Please Enter Organisation",
          }));
        else setErrors((prev) => ({ ...prev, organisation: "" }));
        break;

      case "email":
        setEmail(value);
        if (!value)
          setErrors((prev) => ({
            ...prev,
            email: "Please Enter Email Address",
          }));
        else if (!emailRegex.test(value))
          setErrors((prev) => ({
            ...prev,
            email: "Please Enter Valid Email Address",
          }));
        else setErrors((prev) => ({ ...prev, email: "" }));
        break;

      case "message":
        setMessage(value);
        if (!value)
          setErrors((prev) => ({ ...prev, message: "Please Enter Message" }));
        else if (!alpha_allwd.test(value))
          setErrors((prev) => ({ ...prev, message: "Letters and space only" }));
        else setErrors((prev) => ({ ...prev, message: "" }));
        break;

      case "locationType": // ✅ NEW
        setLocationType(value);
        if (!value)
          setErrors((prev) => ({
            ...prev,
            locationType: "Please Select Location",
          }));
        else setErrors((prev) => ({ ...prev, locationType: "" }));
        break;

      case "sectorType": // ✅ NEW
        setSectorType(value);
        if (!value)
          setErrors((prev) => ({
            ...prev,
            sectorType: "Please Select Location",
          }));
        else setErrors((prev) => ({ ...prev, sectorType: "" }));
        break;

      default:
        break;
    }
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    setStatusMessage("");
    if (!validateForm()) return;

    setLoading(true);

    const formData = {
      date,
      name,
      phone,
      organisation,
      email,
      message,
    };

    try {
      // 🧠 Select EmailJS Template based on Enquiry Type
      let templateId = "";

      switch (locationType) {
        case "Farukhnagar-I":
          templateId = "template_8xqcdvi";
          break;
        case "Farukhnagar-II":
          templateId = "template_8xqcdvi";
          break;
        case "Delhi-I":
          templateId = "template_8xqcdvi";
          break;
        case "Delhi-II":
          templateId = "template_8xqcdvi";
          break;
        case "Bilaspur":
          templateId = "template_8xqcdvi";
          break;
        case "Kothur":
          templateId = "template_a6m74s3";
          break;
        case "Patancheru":
          templateId = "template_a6m74s3";
          break;
        case "Hosur":
          templateId = "template_a6m74s3";
          break;
        case "Dobbaspet-I":
          templateId = "template_a6m74s3";
          break;
        case "Dobbaspet-II":
          templateId = "template_a6m74s3";
          break;
        case "Chakan-V":
          templateId = "template_r9mkbyb";
          break;
        case "Bhayala":
          templateId = "template_r9mkbyb";
          break;
        default:
          templateId = "template_r9mkbyb";
          break;
      }

      // ✅ Send via EmailJS (Dynamic template)
      await emailjs.sendForm(
        "service_38rulc9",
        templateId,
        formRef.current,
        "SsPYHKCapw4h-xBn_"
      );

      // ✅ Also send data to Google Sheet
      await fetch(
        "https://script.google.com/macros/s/AKfycbxg37VAUtKWvT0jKRStPB-b2pvgSY5oUdN8r61Umd2IMWADbiLRGYrm-WQ20uFjx_AIlg/exec",
        {
          method: "POST",
          body: new FormData(formRef.current),
        }
      );

      setStatusMessage("Your message has been sent successfully!");
      formRef.current.reset();
      setDate("");
      setName("");
      setPhone("");
      setOrganisation("");
      setEmail("");
      setMessage("");
      setLocationType("");
      setSectorType("");
      setErrors({});
    } catch (err) {
      console.error(err);
      setStatusMessage("Error sending message. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  // const handleChange = (setter) => (e) => setter(e.target.value);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1 }}
          className="fixed inset-0 flex justify-end items-center z-[999999]"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.7)" }} // 👈 30% transparent black
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 200, damping: 30 }}
            className="bg-[#fff] p-6 w-full max-w-[480px] h-full overflow-auto relative"
          >
            <div className="flex justify-between">
              {/* Header */}
              <h2 className="text-black lg:text-[33px] text-[25px] bw-r lg:mt-[25px] mt-[55px] uppercase">
                Book A Site Visit
              </h2>

              {/* Close Button */}
              <button
                onClick={onClose}
                className=" text-black md:text-7xl font-[100] cursor-pointer md:mt-auto mt-[30px] text-[50px]"
              >
                &times;
              </button>
            </div>

            {/* <form className="space-y-0 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="flex flex-col">
                  <label className="text-black mb-1 bw-r">Location</label>
                  <select
                    value={park}
                    onChange={(e) => setPark(e.target.value)}
                    className=" bw-r w-full border-b border-[#CDCDCD] focus:border-white focus:outline-none py-3 bg-transparent appearance-none pr-8 text-black"
                  >
                    <option className="text-black bw-r" value="">
                      - Select Park -
                    </option>
                    <option className="text-black bw-r" value="Park1">
                      FARUKNAGAR1
                    </option>
                    <option className="text-black bw-r" value="Park2">
                      FARUKNAGAR2
                    </option>
                    <option className="text-black bw-r" value="Park3">
                      DELHI1
                    </option>
                    <option className="text-black bw-r" value="Park4">
                      DELHI2
                    </option>
                    <option className="text-black bw-r" value="Park5">
                      BILASPUR
                    </option>
                    <option className="text-black bw-r" value="Park6">
                      KOTHUR
                    </option>
                    <option className="text-black bw-r" value="Park7">
                      HOSUR
                    </option>
                    <option className="text-black bw-r" value="Park8">
                      DOBBASPET1
                    </option>
                    <option className="text-black bw-r" value="Park9">
                      DOBBASPET2
                    </option>
                  </select>
                </div>

                <div className="flex flex-col">
                  <label className="text-black mb-1 bw-r">Select Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className=" bw-r w-full border-b border-[#CDCDCD] focus:border-white focus:outline-none py-3 text-black placeholder-white"
                  />
                </div>
              </div>

              <div className="flex flex-col mt-4">
                <label className="text-black mb-1 bw-r">Sector</label>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className=" bw-r w-full border-b border-[#CDCDCD] focus:border-white focus:outline-none py-3 bg-transparent appearance-none pr-8 text-black"
                >
                  <option className="text-black bw-r" value="">
                    3PL
                  </option>
                  <option className="text-black bw-r" value="Logistics">
                    Logistics
                  </option>
                  <option className="text-black bw-r" value="Warehousing">
                    Warehousing
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="flex flex-col">
                  <label className="text-black mb-1 bw-r">Name</label>
                  <input
                    type="text"
                    placeholder=""
                    className=" bw-r w-full border-b border-[#CDCDCD] focus:border-white focus:outline-none py-3 text-black placeholder-white"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-black mb-1 bw-r">Email Address</label>
                  <input
                    type="email"
                    placeholder=""
                    className=" bw-r w-full border-b border-[#CDCDCD] focus:border-white focus:outline-none py-3 text-black placeholder-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="flex flex-col">
                  <label className="text-black mb-1 bw-r">Phone No</label>
                  <input
                    type="tel"
                    placeholder=""
                    className=" bw-r w-full border-b border-[#CDCDCD] focus:border-white focus:outline-none py-3 text-black placeholder-white"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-black mb-1 bw-r">Organisation</label>
                  <input
                    type="text"
                    placeholder=""
                    className=" bw-r w-full border-b border-[#CDCDCD] focus:border-white focus:outline-none py-3 text-black placeholder-white"
                  />
                </div>
              </div>


              <div className="flex flex-col mt-4">
                <label className="text-black mb-1 bw-r">Tell Us More</label>
                <textarea
                  placeholder="Enter your message"
                  rows={3}
                  className="w-full border-b border-[#CDCDCD] focus:border-white focus:outline-none py-2 resize-none text-black placeholder-white bw-r"
                />
              </div>

              <button
                type="submit"
                className="w-[35%] rounded-full bg-black text-black py-3 uppercase tracking-[0.2em] hover:bg-gray-800 transition cursor-pointer mt-3 bw-m"
              >
                Submit
              </button>
            </form> */}

            <form
              ref={formRef}
              onSubmit={sendEmail}
              className="space-y-8 sm:space-y-10 w-full mt-[20px]"
            >
              {/* location Type */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 relative xl:mb-[40px]">
                <div className="relative">
                  <select
                    name="location"
                    value={locationType}
                    onChange={handleChange("locationType")} // ✅ NEW
                    className={`w-full border-b py-2 bg-transparent appearance-none pr-8 text-[#000] placeholder-[#000] bw-r focus:outline-none ${
                      errors.locationType
                        ? "border-[#fff59d] error_line"
                        : "border-[#CDCDCD] "
                    }`}
                  >
                    <option value="" disabled className="text-black">
                      Select Location
                    </option>
                    <option className="text-black" value="Farukhnagar-I">
                      Farukhnagar-I
                    </option>
                    <option className="text-black" value="Farukhnagar-II">
                      Farukhnagar-II
                    </option>
                    <option className="text-black" value="Delhi-I">
                      Delhi-I
                    </option>
                    <option className="text-black" value="Delhi-II">
                      Delhi-II
                    </option>
                    <option className="text-black" value="Bilaspur">
                      Bilaspur
                    </option>
                    <option className="text-black" value="Kothur">
                      Kothur
                    </option>
                    <option className="text-black" value="Patancheru">
                      Patancheru
                    </option>
                    <option className="text-black" value="Hosur">
                      Hosur
                    </option>
                    <option className="text-black" value="Dobbaspet-I">
                      Dobbaspet-I
                    </option>
                    <option className="text-black" value="Dobbaspet-II">
                      Dobbaspet-II
                    </option>
                    <option className="text-black" value="Chakan-V">
                      Chakan-V
                    </option>
                    <option className="text-black" value="Bhayala">
                      Bhayala
                    </option>
                  </select>
                  <svg
                    className="absolute right-2 bottom-3 w-4 h-4 pointer-events-none text-black"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 9l6 6 6-6"
                    />
                  </svg>
                  {errors.locationType && (
                    <p className="eqstky_error_msg">{errors.locationType}</p> // ✅ NEW
                  )}
                </div>

                <div className="relative">
                  <input
                    placeholder="Selet Date"
                    type="date"
                    value={date}
                    onChange={handleChange("date")}
                    className={`w-full border-b py-2 text-black placeholder-[#000] bw-r focus:outline-none ${
                      errors.date
                        ? "border-[#fff59d] error_line"
                        : "border-[#CDCDCD] "
                    }`}
                  />
                  {errors.date && (
                    <p className="eqstky_error_msg">{errors.date}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-1 gap-4 sm:gap-12 relative xl:mb-[40px]">
                <div className="relative">
                  <select
                    name="location"
                    value={sectorType}
                    onChange={handleChange("sectorType")} // ✅ NEW
                    className={`w-full border-b py-2 bg-transparent appearance-none pr-8 text-[#000] placeholder-[#000] bw-r focus:outline-none ${
                      errors.sectorType
                        ? "border-[#fff59d] error_line"
                        : "border-[#CDCDCD] "
                    }`}
                  >
                    <option value="" disabled className="text-black">
                      Select Sector
                    </option>
                    <option className="text-black" value="3PL">
                      3PL
                    </option>
                    <option className="text-black" value="Automobile">
                      Automobile
                    </option>
                    <option className="text-black" value="Automotive Ancillary">
                      Automotive Ancillary
                    </option>
                    <option
                      className="text-black"
                      value="Construction Materials"
                    >
                      Construction Materials
                    </option>
                    <option className="text-black" value="Consumer Durable">
                      Consumer Durable
                    </option>
                    <option className="text-black" value="E-Commerce">
                      E-Commerce
                    </option>
                    <option className="text-black" value="Electronics">
                      Electronics
                    </option>
                    <option className="text-black" value="Engineering">
                      Engineering
                    </option>
                    <option className="text-black" value="FMCD">
                      FMCD
                    </option>
                    <option className="text-black" value="FMCG">
                      FMCG
                    </option>
                    <option className="text-black" value="IT">
                      IT
                    </option>
                    <option className="text-black" value="Pharma">
                      Pharma
                    </option>
                    <option className="text-black" value="Renewable Energy">
                      Renewable Energy
                    </option>
                    <option className="text-black" value="Others">
                      Others
                    </option>
                  </select>
                  <svg
                    className="absolute right-2 bottom-3 w-4 h-4 pointer-events-none text-black"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 9l6 6 6-6"
                    />
                  </svg>
                  {errors.sectorType && (
                    <p className="eqstky_error_msg">{errors.sectorType}</p> // ✅ NEW
                  )}
                </div>
              </div>

              {/* Name & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 xl:mb-[55px]">
                <div className="relative">
                  <input
                    placeholder="Name"
                    type="text"
                    name="name"
                    value={name}
                    onChange={handleChange("name")}
                    className={`w-full border-b py-2 text-black placeholder-[#000] bw-r focus:outline-none ${
                      errors.name
                        ? "border-[#fff59d] error_line"
                        : "border-[#CDCDCD] "
                    }`}
                  />
                  {errors.name && (
                    <p className="eqstky_error_msg">{errors.name}</p>
                  )}
                </div>

                <div className="relative">
                  <input
                    placeholder="Email Address"
                    type="email"
                    name="email"
                    value={email}
                    onChange={handleChange("email")}
                    className={`w-full border-b py-2 text-black placeholder-[#000] bw-r focus:outline-none ${
                      errors.email
                        ? "border-[#fff59d] error_line"
                        : "border-[#CDCDCD] "
                    }`}
                  />
                  {errors.email && (
                    <p className="eqstky_error_msg">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Organisation & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 xl:mb-[55px]">
                <div className="relative">
                  <input
                    placeholder="Organisation"
                    type="text"
                    name="organisation"
                    value={organisation}
                    onChange={handleChange("organisation")}
                    className={`w-full border-b py-2 text-black placeholder-[#000] bw-r focus:outline-none ${
                      errors.organisation
                        ? "border-[#fff59d] error_line"
                        : "border-[#CDCDCD] "
                    }`}
                  />
                  {errors.organisation && (
                    <p className="eqstky_error_msg">{errors.organisation}</p>
                  )}
                </div>
                <div className="relative">
                  <input
                    placeholder="Phone No"
                    type="text"
                    name="phone"
                    value={phone}
                    onChange={handleChange("phone")}
                    className={`w-full border-b py-2 text-black placeholder-[#000] bw-r focus:outline-none ${
                      errors.phone
                        ? "border-[#fff59d] error_line"
                        : "border-[#CDCDCD] "
                    }`}
                  />
                  {errors.phone && (
                    <p className="eqstky_error_msg">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  placeholder="Tell Us More"
                  name="message"
                  rows="3"
                  value={message}
                  onChange={handleChange("message")}
                  className={`mb-[-5px] w-full border-b py-2 text-black placeholder-[#000] bw-r focus:outline-none resize-none ${
                    errors.message
                      ? "border-[#fff59d] error_line"
                      : "border-[#CDCDCD] "
                  }`}
                />
                {errors.message && (
                  <p className="eqstky_error_msg">{errors.message}</p>
                )}
              </div>

              {/* Submit */}
              <div className="pt-4">
                {/* <button
          type="submit"
          className="w-full bg-black text-black py-3 uppercase tracking-[0.2em] hover:bg-gray-800 transition cursor-pointer"
        >
          Submit
        </button> */}

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-black text-white py-3 uppercase tracking-[0.2em] hover:bg-gray-800 transition cursor-pointer"
                >
                  {loading ? "Sending..." : "Submit"}
                </button>

                {statusMessage && (
                  <p
                    className={`mt-4 font-semibold ${
                      statusMessage.includes("success")
                        ? "text-green-600"
                        : "text-[#fff59d]"
                    }`}
                  >
                    {statusMessage}
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Book_Site_Form;
