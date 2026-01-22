"use client"

import { useChatStatus } from "@/features/chat/presentation/components/providers/ChatStatusProvider"
import { useModel } from "@/features/chat/presentation/components/providers/ModelProvider"
import { useModels } from "@/features/chat/presentation/components/providers/ModelsProvider"
import { useTools } from "@/features/chat/presentation/components/providers/ToolsProvider"
import { Combobox } from "@/presentation/components/ui/customized/combobox"

export function ChatModelCombobox() {
  const { model, setModel } = useModel()
  const { updateTools } = useTools()
  const { models } = useModels()
  const { isProcessing } = useChatStatus()

  return (
    <Combobox
      disabled={isProcessing}
      items={models.map(model => {
        return { value: model.id.toString(), label: model.name }
      })}
      className={"flex-1"}
      value={model?.id.toString() || ""}
      onValueChange={(modelId) => {
        const newModel = models.find(targetModel => {
          return Number(modelId) === targetModel.id
        })
        setModel(newModel || null)
        updateTools("replace", [])
      }}
    />
  )
}
