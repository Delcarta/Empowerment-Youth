import React from 'react'
import { Helmet } from 'react-helmet'
import { ScrollRestoration } from 'react-router-dom'
import ContactAddress from '@/components/sections/contactAddress'
import ContactForm from '@/components/sections/contactForm'
import GoogleMap from '@/components/sections/googleMap'
import NewsletterTwo from '@/components/sections/newsletters/newsletterTwo'
import PageTitle from '@/components/sections/pageTitle'

const ContactUs = () => {
  return (
    <>
        <Helmet>
            <title>Empowerment Youth</title>
            <meta name="description" content="Empowerment Youth" />
        </Helmet>
      <main>
        <PageTitle pageName={"Contact Us"} breadcrumbCurrent={"Contact Us"} />
        <ContactAddress />
        <GoogleMap />
        <ContactForm />
        <NewsletterTwo />
      </main>
      <ScrollRestoration/>
    </>
  )
}

export default ContactUs