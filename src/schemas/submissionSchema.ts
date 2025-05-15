import * as yup from "yup";

export const submissionSchema = yup.object().shape({
  full_name: yup.string().required("Title is required"),
  email: yup.string().required("Description is required"),
  phone_number: yup.string().required("Phone number is required"),
  job: yup.string().required("Job is required"),
  bio: yup.string().required("Bio is required"),
  profile_image: yup.string().nullable(),
  country: yup.string().required("Country is required"),
  time_zone: yup.string().nullable(),
  resume: yup.mixed().required("Resume is required"),
  letter: yup.mixed().required("Letter is required"),
});
