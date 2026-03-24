import { toast } from "sonner"
import axios from "axios"
// import store from "@/redux/store"
import axiosInstance from "./globalConfig"
// import toast from "react-hot-toast"

export function httpErrorHandler(error: any) {
  if (error === null) throw new Error("Unrecoverable error!! Error is null!")
  if (axios.isAxiosError(error)) {
    //here we have a type guard check, error inside this if will be treated as AxiosError
    const response = error?.response
    const request = error?.request
    // const config = error?.config //here we have access the config used to make the api call (we can make a retry using this conf)
    if (error.code === "ERR_NETWORK") {
      // toast.error("Connection problems")
      console.error("Connection problems")
      toast.error("Connection problems", {
        description: "Please check your internet connection",
      })
    } else if (error.code === "ERR_CANCELED") {
      console.error("Connection canceled")
      // toast.error("Connection canceled")
    }
    if (response) {
      //The request was made and the server responded with a status code that falls out of the range of 2xx the http status code mentioned above
      const statusCode = response.status
      if (statusCode === 404) {
        console.error(
          "The requested resource does not exist or has been deleted"
        )
        toast.error("Uh oh! Something went wrong.", {
          description:
            "The requested resource does not exist or has been deleted",
        })
      } else if (statusCode === 401) {
        console.error("Please login to access this resource")
        toast.error("Unauthorized", {
          description: "Invalid email or password. Please try again",
        })
        window.location.href = "/login"

        // toast("Event has been created", {
        //   description: "Sunday, December 03, 2023 at 9:00 AM",
        //   action: {
        //     label: "Undo",
        //     onClick: () => console.log("Undo"),
        //   },
        // })

        //redirect user to login
      } else if (statusCode === 400) {
        toast.error("Uh oh! Something went wrong", {
          description:
            "The requested resource does not exist or has been deleted",
        })
      } else {
        toast.error(response?.data?.data)
      }
    } else if (request) {
      //The request was made but no response was received, `error.request` is an instance of XMLHttpRequest in the browser and an instance of http.ClientRequest in Node.js
      console.error("No response from server")
    }
  } else {
    //Something happened in setting up the request and triggered an Error
    // console.error(error.message)
    if (error.message === "Incorrect password.") {
      toast.error("Invalid email or password", {
        description: "Please try again",
      })
      return
    }
    if (error.message === "User already logged in.") {
      // console.log(error.message)
      toast.error("Something went wrong", {
        description: "Please try again",
      })

      const userData = JSON.parse(localStorage.getItem("user") ?? "{}")
      // console.log(userData)
      if (!userData.userId || !userData.email) return

      axiosInstance
        .post("api/authentication/logout", {
          id: userData.userId,
          email: userData.email,
        })
        .then(() => {
          localStorage.removeItem("isAuthenticated")
          sessionStorage.removeItem("token")
        })
      // .then(() => {
      //   localStorage.removeItem("user")
      // })
      return
    } else
      toast.error("Something went wrong", {
        description: "Please try again",
      })
  }
}
