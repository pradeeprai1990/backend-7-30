const nodemailer = require("nodemailer");
var slugify = require('slugify')
let transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port:  587,
  secure:false,
  auth: {
    user:"pradeep.9997@gmail.com",
    pass: "hrtyxmbnjhkomlim",
  },
});



let createSlug=( title )=>{
  return slugify(title, {
  replacement: '-',  // replace spaces with replacement character, defaults to `-`
  remove: undefined, // remove characters that match regex, defaults to `undefined`
  lower: true,      // convert to lower case, defaults to `false`
  strict: false,     // strip special characters except replacement, defaults to `false`
  locale: 'vi',      // language code of the locale to use
  trim: true         // trim leading and trailing replacement chars, defaults to `true`
})
}

module.exports = { transporter,createSlug };
