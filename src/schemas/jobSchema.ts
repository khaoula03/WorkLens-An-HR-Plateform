import * as yup from "yup";
import dayjs from "dayjs";

export const jobSchema = yup.object().shape({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
  department: yup.string().required("Department is required"),
  open_seats: yup
    .number()
    .typeError("Open seats must be a number")
    .min(1, "There must be at least 1 open seat")
    .required("Open seats are required"),
  skills: yup.string().nullable(),
  job_image: yup.string().nullable(),
  deadline: yup
    .mixed()
    .test("is-date", "Deadline must be a valid date", (value) =>
      value ? dayjs(value).isValid() : true
    )
    .required("Deadline is required"),
});
