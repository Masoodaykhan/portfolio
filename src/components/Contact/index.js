import React from "react";
import styled from "styled-components";
import { useRef } from "react";
import { Bio } from "../../data/constants";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  @media (max-width: 960px) {
    padding: 0px;
  }
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  width: 100%;
  max-width: 1350px;
  padding: 0px 0px 80px 0px;
  gap: 12px;
  @media (max-width: 960px) {
    flex-direction: column;
  }
`;

const Title = styled.div`
  font-size: 42px;
  text-align: center;
  font-weight: 600;
  margin-top: 20px;
  color: ${({ theme }) => theme.text_primary};
  @media (max-width: 768px) {
    margin-top: 12px;
    font-size: 32px;
  }
`;

const Desc = styled.div`
  font-size: 18px;
  text-align: center;
  max-width: 600px;
  color: ${({ theme }) => theme.text_secondary};
  @media (max-width: 768px) {
    margin-top: 12px;
    font-size: 16px;
  }
`;

const ContactLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 24px;
  margin-top: 12px;
  font-size: 16px;
  color: ${({ theme }) => theme.text_secondary};
  & a {
    color: ${({ theme }) => theme.text_primary};
  }
`;

const ContactForm = styled.form`
  width: 95%;
  max-width: 600px;
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => theme.card};
  padding: 32px;
  border-radius: 16px;
  box-shadow: rgba(23, 92, 230, 0.15) 0px 4px 24px;
  margin-top: 28px;
  gap: 12px;
`;

const ContactTitle = styled.div`
  font-size: 24px;
  margin-bottom: 6px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const ContactInput = styled.input`
  flex: 1;
  background-color: transparent;
  border: 1px solid ${({ theme }) => theme.text_secondary};
  outline: none;
  font-size: 18px;
  color: ${({ theme }) => theme.text_primary};
  border-radius: 12px;
  padding: 12px 16px;
  &:focus {
    border: 1px solid ${({ theme }) => theme.primary};
  }
`;

const ContactInputMessage = styled.textarea`
  flex: 1;
  background-color: transparent;
  border: 1px solid ${({ theme }) => theme.text_secondary};
  outline: none;
  font-size: 18px;
  color: ${({ theme }) => theme.text_primary};
  border-radius: 12px;
  padding: 12px 16px;
  &:focus {
    border: 1px solid ${({ theme }) => theme.primary};
  }
`;

const ContactButton = styled.input`
  width: 100%;
  text-decoration: none;
  text-align: center;
  background: hsla(271, 100%, 50%, 1);
  background: linear-gradient(
    225deg,
    hsla(271, 100%, 50%, 1) 0%,
    hsla(294, 100%, 50%, 1) 100%
  );
  background: -moz-linear-gradient(
    225deg,
    hsla(271, 100%, 50%, 1) 0%,
    hsla(294, 100%, 50%, 1) 100%
  );
  background: -webkit-linear-gradient(
    225deg,
    hsla(271, 100%, 50%, 1) 0%,
    hsla(294, 100%, 50%, 1) 100%
  );
  padding: 13px 16px;
  margin-top: 2px;
  border-radius: 12px;
  border: none;
  color: ${({ theme }) => theme.text_primary};
  font-size: 18px;
  font-weight: 600;
`;

const Honeypot = styled.p`
  display: none;
`;

const FormStatus = styled.p`
  font-size: 16px;
  line-height: 1.5;
  color: ${({ theme }) => theme.text_primary};
`;

const FORM_NAME = "contact";

const Contact = () => {
  const [status, setStatus] = React.useState("idle");
  const form = useRef();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form.current)).toString(),
      });
      if (!response.ok) throw new Error(`Form returned ${response.status}`);
      form.current.reset();
      setStatus("sent");
    } catch (error) {
      setStatus("failed");
    }
  };

  return (
    <Container id="contact">
      <Wrapper>
        <Title>Contact</Title>
        <Desc>
          Feel free to reach out to me for any questions or opportunities!
        </Desc>
        <ContactLinks>
          <span>{Bio.location}</span>
          <a href={`mailto:${Bio.email}`}>{Bio.email}</a>
          <a href={Bio.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </ContactLinks>
        <ContactForm ref={form} name={FORM_NAME} method="POST" onSubmit={handleSubmit}>
          <input type="hidden" name="form-name" value={FORM_NAME} />
          <Honeypot>
            <label>Leave this empty: <input name="bot-field" tabIndex="-1" autoComplete="off" /></label>
          </Honeypot>
          <ContactTitle>Email Me 🚀</ContactTitle>
          <ContactInput type="email" name="email" placeholder="Your Email" aria-label="Your email" autoComplete="email" required />
          <ContactInput name="name" placeholder="Your Name" aria-label="Your name" autoComplete="name" required />
          <ContactInput name="subject" placeholder="Subject" aria-label="Subject" required />
          <ContactInputMessage name="message" placeholder="Message" aria-label="Message" rows="4" required />
          <ContactButton type="submit" value={status === "sending" ? "Sending..." : "Send"} disabled={status === "sending"} />
          <div role="status">
            {status === "sent" && <FormStatus>Thanks, your message has been sent. I'll reply by email.</FormStatus>}
            {status === "failed" && (
              <FormStatus>
                Your message didn't send. Please email me at <a href={`mailto:${Bio.email}`} style={{ color: "inherit" }}>{Bio.email}</a>.
              </FormStatus>
            )}
          </div>
        </ContactForm>
      </Wrapper>
    </Container>
  );
};

export default Contact;
