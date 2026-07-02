+++
date = '2026-04-19T14:37:46+08:00'
draft = false
title = 'Steam 2FA'

+++

Steam 2FA密钥的获取过程

*本文实现的目标：创建Steam APP令牌的时候获取到密钥，给自己的服务使用。让两边都能正常工作。*
*前提：Steam TOTP 非标准算法，你的密码存储服务/认证器需要支持Steam令牌码。*

1. 移除旧令牌。移除时会要求验证，各种验证方式都可以完成移除步骤。

2. 下载ASF，预览版就可以： [Releases · JustArchiNET/ArchiSteamFarm · GitHub](https://github.com/JustArchiNET/ArchiSteamFarm/releases)

3. 配置ASF，只需配置bot就行： [ASF web config](https://justarchinet.github.io/ASF-WebConfigGenerator/#/bot)
   bot名称不重要。输入steam用户名密码并选择Enable启用这个配置（不要把用户名输错成昵称）。点击Download下载这个配置文件，文件名：`[bot名称].json`。

4. ASF解压后，到它的config目录，把下载的json配置文件放进去。

   ![image](https://h2cdn.appinn.me/optimized/3X/d/e/de5c0e11a9d44793ba45758ba8ce0f6897533d0e_2_517x348.png)

5. 在开始前，请确保启用加速或其他解决Steam访问问题的工具，否则可能无法建立连接。

6. 启动ASF根目录下的 ArchiSteamFarm.exe，此时应该会需要你输入一个通过邮箱/短信发送的验证码，请输入来完成登录。

   ![image](https://h2cdn.appinn.me/optimized/3X/c/b/cb94daaf99a772ad82caf5681a4109a95c914e13_2_517x227.png)

   

7. 按“C”进入命令输入模式，输入 `2fainit [bot名称]`
   ![image](https://h2cdn.appinn.me/original/3X/5/3/533e0fd3ae72acb511589cbce30e29146149c191.png)

8. 此时如果有邮箱/短信发送的验证码，请忽略。

9. 打开手机steam，添加一个新令牌并按照正常流程完成绑定。

10. 继续在 ArchiSteamFarm.exe 界面输入命令：`2fafinalized [bot名称] <刚刚配置的手机令牌码>`
    （我只有一个bot，没写bot名也不要紧）
    ![image](https://h2cdn.appinn.me/original/3X/4/d/4d5b21701cc9b3838d458dba553e34eb38af7345.png)

11. 如果没有错误，查看config目录中应该会有 `[Bot名称].maFile.NEW`，使用文本编辑器打开它。

    ![image](https://h2cdn.appinn.me/optimized/3X/c/9/c9cbf30bb36db0c64ed4cf55cf4d105b667aa457_2_517x248.png)

12. 在文件中会看到这样的字段：`"uri": "otpauth://totp/Steam:steamid?secret=********************************&issuer=Steam" `
    这里secret的值就是需要的密钥。
    比如 Bitwarden / Vaultwarden 中就是 steam://********************************

    ![image](https://h2cdn.appinn.me/optimized/3X/8/7/87de6ff33b04a0dce0d551b2b2326856d7760f00_2_412x375.png)

    

13. 到这里配置就完成了，Steam令牌码和第三方验证器会显示相同的验证码。

参考：https://meta.appinn.net/t/topic/79043
