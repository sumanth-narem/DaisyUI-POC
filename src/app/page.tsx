"use client"

import { IconButton } from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function page() {
  return (
    <>
      <div className='h-screen w-screen flex-center' style={
        {
          background: `url(Mesh.png)`,
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          backgroundSize: "cover"
        }
      }>
        <div className='bg-base-100 py-12 px-16 rounded-[20px] flex-center max-w-[628px] w-full'
          style={{
            boxShadow:
              "0 0 0 1px rgba(0, 0, 0, 0.08), 0 1px 1px 0 rgba(0, 0, 0, 0.10), 0 2px 2px 0 rgba(0, 0, 0, 0.05), 0 2px 6px 0 rgba(0, 0, 0, 0.04)"
          }}
        >
          <div className='flex-center'>
            <Image
              alt='Rever'
              src="/ReverLogo.svg"
              width="102"
              height="32"
            />
            <h1 className='font-subheading my-12'>Sign in to your account</h1>
          </div>
          <form className='w-full flex-center'>
            <Input
              disable={false}
              icon_position='no icon'
              icon_type='no icon'
              input_style='primary'
              input_type='email'
              label='Email'
              className='w-full'
            />
            <Input
              disable={false}
              icon_position='right'
              icon_type='eye'
              input_style='primary'
              input_type='password'
              label='Password'
              className='w-full mt-4'
            />
            <div className='w-full'>
              <Link href={"/"} className='green-hyperlink text-2xs'>Forgot password?</Link>
            </div>
          </form>
          <div className='mt-6 mb-7 w-full flex-center gap-2'>
            <IconButton
              name="Sign in"
              type='submit'
              button_type='primary'
            />
            <div className='divider text-2xs text-(--color-secondary-800)'>Or</div>
            <IconButton
              name="Sign in using OTP"
              type='submit'
              button_type='secondary'
            />
          </div>
          <div className='flex-center gap-9'>
            <p className='font-medium text-sm'>Don’t have an account? <Link href="/" className='green-hyperlink'>Sign up</Link></p>
            <p className='text-center text-2xs font-medium'>By continuing, you acknowledge that you understand and agree to the <Link href="/" className='neutral-hyperlink'>Terms of Service</Link>, <Link href="/" className='neutral-hyperlink'>EULA</Link>, and <Link href="/" className='neutral-hyperlink'>Privacy Policy</Link>.</p>
          </div>
        </div>
      </div >
    </>
  )
}

export default page