import Mailgen from "mailgen";
import nodemailer from "nodemailer";



export const sendMail = async (options) => {
    const mailGenerator = new Mailgen({
        theme:"default",
        product: {
            name:"task Manager",
            link: "https://mailgen.js",
        },
    });

    var emailText = mailGenerator.generatePlaintext(options.mailGenContent);
    var emailHtml = mailGenerator.generate(options.mailGenContent);

    const transporter = nodemailer.createTransport({
        host: process.env.MAILTRAP_SMTP_HOST,
        Port: process.env.MAILTRAP_SMTP_PORT,
        secure: false,
        auth: {
            user: process.env.MAILTRAP_SMTP_USER,
            pass: process.env.MAILTRAP_SMTP_PASS,
        },
    });

    const mail = {
        from: "mail.shiv123@gmqil.com", // sender address
        to: "options.email", // list of recivers
        subject: options.subject, // subject line
        text: emailText, // plain text body
        html: emailHtml, // html body

    };

    try {
        await transporter.sendMail(mail)
        
    } catch (error) {
        console.error("Email Failed", error)
        
    }


    
}



export const emailVerificationMailGenContent = (username, verificationUrl) => {
    return {
        body: {
        name: 'John Appleseed',
        intro: 'Welcome to Mailgen! We\'re very excited to have you on board.',
        action: {
            instructions: 'To get started with Mailgen, please click here:',
            button: {
                color: '#22BC66', // Optional action button color
                text: 'Confirm your account',
                link: 'https://mailgen.js/confirm?s=d9729feb74992cc3482b350163a1a010'
            }
        },
        outro: 'Need help, or have questions? Just reply to this email, we\'d love to help.'
    }

    }
}



const forgotPasswordMailGenContent = (username, passwordResetUrl) => {
    return {
        body: {
        name: 'John Appleseed',
        intro: 'We get a request to reset your password.',
        action: {
            instructions: 'To change your passord, please click the button:',
            button: {
                color: '#22BC66', // Optional action button color
                text: 'reset password',
                link: 'passwordResetUrl',
            }
        },
        outro: 'Need help, or have questions? Just reply to this email, we\'d love to help.'
    }

    }
}

//for explaination

// SendmailTransport({
//     email: user.email,
//     subject: "aqas",
//     mailGenContent: emailVerificationMailGenContent(
//         username,
//         ``
//     )
// });