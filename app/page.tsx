import Link from "next/link";

export default function Page() {
  return (
    <div className="m-10">
      <div className="mr-20 p-10 w-[50%] border-2 border-black ">
        <hr className="w-[60%] border-black border-2"></hr>
        <div className="text-3xl text-black font-bold">Shruti Lalotra</div>
        <div className="pt-4">
          <div className="text-emerald-500 mb-1 ">
            Junior Frontend Developer
          </div>
          <div className="text-sm ">Village Palli, bari brahmna, jammu</div>
          <div className="text-sm ">+91 6005307091</div>
          <div className="text-sm ">shruti.lalotra27@gmail.com</div>
        </div>

        <div className="pt-5">
          <div className="text-emerald-500 mb-1 ">Skills</div>
          <div className="text-sm">
            HTML, CSS, Javascript, Tailwind css, ReactJS, NextJS, GraphQl, Unit Testing etc.
          </div>
        </div>
        <div className="pt-5">
          <div className="text-emerald-500 mb-1 ">Education</div>
          <div className="text-blue-400 ">LDRP-ITR, Gandhinagar - BE-IT</div>
          <div className="text-sm">August 2018 - April 2022</div>
          <div className="text-sm">Organize Event in College Fest</div>
        </div>

        <div className="pt-5">
          <div className="text-emerald-500 mb-1 ">Experience</div>
          <div className="text-blue-400 ">Openxcell - Software Engineer</div>
          <div className="text-sm">August 2021 - July 2024</div>
          <ul className="list-disc ml-5 text-sm">
            <li>Client Calls</li>
            <li>Meeting Expectations</li>
            <li>Performer of the Quarter</li>
          </ul>
        </div>
        <div className="pt-3">
          <div className="text-blue-400 ">Openxcell - Software Engineer</div>
          <div className="text-sm">August 2021 - July 2024</div>
          <ol className="list-disc ml-5 text-sm">
            <li>Client Calls</li>
            <li>Meeting Expectations</li>
            <li>Performer of the Quarter</li>
          </ol>
        </div>

        <div className="pt-5">
          <div className="text-emerald-500 mb-1 ">Experience</div>
          <div className="text-fuchsia-700">
            <Link href="https://www.linkedin.com/in/shruti-lalotra-6261b31ab/">
              LinkedIN
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
