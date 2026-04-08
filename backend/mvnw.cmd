@REM ----------------------------------------------------------------------------
@REM Maven Wrapper startup batch script for Windows
@REM ----------------------------------------------------------------------------

@IF "%__MVNW_ARG0__%"=="" SET __MVNW_ARG0__=%~dpnx0
@SET __MVNW_PSMODULEP_SAVE=%PSModulePath%
@SET PSModulePath=
@FOR /F "usebackq tokens=1* delims==" %%A IN (`set`) DO @IF /I "%%A"=="PSModulePath" SET "PSModulePath=%%B"
@SET PSModulePath=%__MVNW_PSMODULEP_SAVE%
@SET __MVNW_PSMODULEP_SAVE=
@SET MVNW_JAVA_COMMAND=java
@IF NOT "%JAVA_HOME%"=="" SET "MVNW_JAVA_COMMAND=%JAVA_HOME%\bin\java.exe"

@SET WRAPPER_JAR="%~dp0\.mvn\wrapper\maven-wrapper.jar"

%MVNW_JAVA_COMMAND% %MVNW_JAVA_OPTS% "-Dmaven.multiModuleProjectDirectory=%~dp0." -cp %WRAPPER_JAR% org.apache.maven.wrapper.MavenWrapperMain %*
IF ERRORLEVEL 1 goto error
goto end

:error
set ERROR_CODE=1

:end
@endlocal & set ERROR_CODE=%ERROR_CODE%
EXIT /B %ERROR_CODE%
