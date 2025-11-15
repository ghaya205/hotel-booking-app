import React from 'react';

const IntroForm = () => {
  function formSubmitted(e) {
    e.preventDefault(); // prevent form from reloading the page
    console.log('Form submitted');
  }

  function handleInputUpdate(e) {
    const { name, value } = e.target;
    console.log(name, value); // fixed console.log
  }

  return (
    <form onSubmit={formSubmitted}>
      <label htmlFor="name">
        Name
        <input
          type="text"
          name="name"
          onChange={handleInputUpdate}
          placeholder="oooo"
        />
      </label>
      <label htmlFor="email">
        Email
        <input
          type="email"
          name="email"
          onChange={handleInputUpdate}
          placeholder="email"
        />
      </label>
      <label>
        <input type="radio" name="F" />F
      </label>
      <label>
        <input type="radio" name="M" />M
      </label>
      <select name="" id="">
        <option value="a">aaa</option>
      </select>
      <button type="submit">Submit</button>
    </form>
  );
};

export default IntroForm;
