Set WshShell = CreateObject("WScript.Shell")
Dim FSO, strPath
Set FSO = CreateObject("Scripting.FileSystemObject")
strPath = FSO.GetParentFolderName(WScript.ScriptFullName)

' Run server hidden in background (window style 0 = hidden)
WshShell.Run "cmd /c cd /d """ & strPath & "\server"" && npm start", 0, False

' Wait briefly and open default web browser
WScript.Sleep 1200
WshShell.Run "http://localhost:3000"
