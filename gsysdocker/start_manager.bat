@echo off
echo Starting GSystem Manager Server...
echo -----------------------------------
echo This terminal will remain open for the Manager Bridge.
echo To stop the manager, close this window.
echo -----------------------------------

:: Open the browser first to the Manager UI
start http://localhost:3000/GSysManager.html

:: Start the manager bridge server
node manager.js

@pause
