import geminiResponse from "../gemini.js"
import User from "../models/userModels.js"


export async function getAllUser(req, res) {
  try {
    const userId = req.userId
    const user = await User.findById(userId).select("-password")
    if (!user) {
      return res.status(400).send({
        success: false,
        message: "user not found"
      })
    }
    res.status(200).send({
      success: true,
      message: "get user data",
      user
    })
  } catch (error) {
    res.status(500).send({
      success: false,
      message: error.message,
      error
    })
  }
}



export async function updateAssistant(req, res) {
  try {
    const { assName, image } = req.body;
    const user = await User.findByIdAndUpdate(req.userId, {
      assistantName: assName,
      assistantImage: image
    }, { new: true }).select('-password')
    return res.status(200).json({
      success: true,
      message: "Assistant create successfully",
      user
    })
  } catch (error) {
    res.status(500).send({
      success: false,
      message: error.message,
      error
    })
  }
}




export async function askByAss(req, res) {
  try {
    const { prompt } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({
        success: false,
        message: "Prompt is required"
      });
    }

    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    if (!user.assistantName) {
      return res.status(400).json({
        success: false,
        message: "Please create your assistant first"
      });
    }

    const result = await geminiResponse(
      prompt.trim(),
      user.assistantName,
      user.name
    );

    return res.status(200).json({
      success: true,
      result
    });

  } catch (error) {
    console.log("Ask Assistant Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
}