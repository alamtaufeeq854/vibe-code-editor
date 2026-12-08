import React from "react";
import Image from "next/image";
import SignInFormClient from "@/modules/auth/components/sign-in-form-client";

const Page = () => {
  return (
    <>
      <Image
        className="m-6 object-cover"
        src={"/login.svg"}
        alt="Login-Image"
        height={300}
        width={300}
        priority
      />
      <SignInFormClient />
    </>
  );
};

export default Page;
