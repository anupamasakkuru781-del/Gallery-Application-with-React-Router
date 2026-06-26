function Contact() {
  return (
    <div className="contact">
      <form>
        <h1>Contact Us</h1>

        <input
          type="text"
          placeholder="Enter Your Name"
          required
        />

        <input
          type="email"
          placeholder="Enter Your Email"
          required
        />

        <textarea
          rows="7"
          placeholder="Enter Your Message"
          required
        ></textarea>

        <button type="submit">
          Submit
        </button>
      </form>
    </div>
  );
}

export default Contact;