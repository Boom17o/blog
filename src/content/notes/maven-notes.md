---
title: "Maven 筆記"
description: "Java 專案建置工具 Maven 的完整學習筆記。"
topic: dev
status: evergreen
tags: ["Java","Maven"]
source: hackmd
draft: true
---
```=xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
	xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xsi:schemaLocation="http://maven.apache.org/POM/4.0.0
						http://maven.apache.org/xsd/maven-4.0.0.xsd">
	<modelVersion>4.0.0</modelVersion>
	
	<!-- The Basics -->
	<groupId>com.company</groupId><!--公司名稱 or 專案名稱-->
	<artifactId>project-pom</artifactId><!--專案名稱 or 系統(模組)名稱 -->
	<version>1.0.0</version><!--版本號(自訂)-->
	
	<packaging>pom</packaging><!--打包的檔案格式jar/pom/war..之類的-->
	
	<!--會將檔案存放至對應的local repository中的com/company/project-pom/project-pom-1.0.0.pom(可補圖)-->
    
    <!--建立子目錄的模組(folder)，假設建maven的folder叫做test，test/web目錄下會有pom.xml-->
    <modules>
		<module>web</module>
        <module>service</module>
		<module>persist</module>
        <module>common</module>
        <module>batch</module>
    </modules>
	
    <!--版本號資訊-->
    <properties>
		<!-- Test -->
		<junit.version>4.12</junit.version>
		
		<!-- Log -->
		<org.slf4j.version>1.7.32</org.slf4j.version>
		<org.codehaus.groovy.version>3.0.7</org.codehaus.groovy.version>
		<org.apache.logging.log4j.version>2.17.1</org.apache.logging.log4j.version>
		
		<!-- Persistence -->
		<com.oracle.ojdbc6.version>11.2.0.3</com.oracle.ojdbc6.version>
		<javax.persistence.version>2.2</javax.persistence.version>
		
		<!-- Hibernate -->
		<org.hibernate.core.version>5.5.3.Final</org.hibernate.core.version>
		
		<!-- Spring -->
		<spring.version>5.3.25</spring.version>

		<javax.servlet.jstl.version>1.2</javax.servlet.jstl.version>
		<javax.servlet.servlet-api.version>3.1.0</javax.servlet.servlet-api.version>
		
		<!-- Web -->
		<org.owasp.esapi.version>2.1.0.1</org.owasp.esapi.version>
		
		<!-- JSON -->
		<com.metaparadigm.json-rpc.version>1.0</com.metaparadigm.json-rpc.version>
		
		<!-- COMMON -->
		<commons.fileupload.version>1.4</commons.fileupload.version>
		<commons.io.version>2.8.0</commons.io.version>
		<commons.collections.version>3.2.2</commons.collections.version>
		<commons.lang.version>2.6</commons.lang.version>
		<commons.lang3.version>3.12.0</commons.lang3.version>
		<commons.beanutils.version>1.9.4</commons.beanutils.version>
		<org.apache.ant.version>1.10.12</org.apache.ant.version>
		<org.apache.httpcomponents.httpclient.version>4.5.13</org.apache.httpcomponents.httpclient.version>
		<org.apache.httpcomponents.httpcore.version>4.4.15</org.apache.httpcomponents.httpcore.version>
		
		<!-- REPORT -->
		<net.sf.jasperreports.version>3.5.3</net.sf.jasperreports.version>
        <com.lowagie.itextasian.version>1.0</com.lowagie.itextasian.version>
		<com.lowagie.itext.version>2.1.7.js8</com.lowagie.itext.version>
		<org.apache.poi.version>5.0.0</org.apache.poi.version>
		<commons-digester.version>2.1</commons-digester.version> 
		<ireport.jdt-compiler.version>3.1.1</ireport.jdt-compiler.version> 
        <!-- Mail -->
		<com.sun.mail.version>1.6.2</com.sun.mail.version>		
		<!-- Quartz -->
		<org.quartz-scheduler.version>2.3.2</org.quartz-scheduler.version>
		
		<com.caucho.version>4.0.65</com.caucho.version>
		<com.opencsv.version>5.7.1</com.opencsv.version>
		<!-- TOOLS -->
		<com.fasterxml.jackson.version>2.13.5</com.fasterxml.jackson.version>
		
		<!-- Build -->
		<jdk.version>1.8</jdk.version>
		<project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
		<maven-surefire-plugin.version>2.19.1</maven-surefire-plugin.version>
		<!--<org.apache.maven.plugins.maven-resources-plugin.version>3.0.2</org.apache.maven.plugins.maven-resources-plugin.version>-->
		<maven-compiler-plugin.version>3.8.0</maven-compiler-plugin.version>
		<maven-war-plugin.version>3.2.2</maven-war-plugin.version>
		<maven-eclipse-plugin.version>2.9</maven-eclipse-plugin.version>
		<maven-clean-plugin.version>3.0.0</maven-clean-plugin.version>
		<maven-antrun-plugin.version>1.8</maven-antrun-plugin.version>
		<org.codehaus.mojo.native2ascii-maven-plugin.version>2.0.1</org.codehaus.mojo.native2ascii-maven-plugin.version>
		<maven.build.timestamp.format>yyyy-MM-dd'T'HH:mm:ss'Z'</maven.build.timestamp.format>
	</properties>
    
	<!--引用maven jar的部分-->
	<dependencyManagement>
		<dependencies>
		    <dependency>
				<groupId>org.slf4j</groupId>
				<artifactId>slf4j-api</artifactId>
				<version>${org.slf4j.version}</version>
			</dependency>
			<dependency>
				<groupId>org.apache.logging.log4j</groupId>
				<artifactId>log4j-core</artifactId>
				<version>${org.apache.logging.log4j.version}</version>
			</dependency>
			<dependency>
				<groupId>org.apache.logging.log4j</groupId>
				<artifactId>log4j-api</artifactId>
				<version>${org.apache.logging.log4j.version}</version>
			</dependency>

			<dependency>
				<groupId>com.oracle</groupId>
				<artifactId>ojdbc6</artifactId>
				<version>${com.oracle.ojdbc6.version}</version>
			</dependency>
			<dependency>
				<groupId>com.sun.mail</groupId>
				<artifactId>javax.mail</artifactId>
				<version>${com.sun.mail.version}</version>
			</dependency>
			<!-- add -->
			<dependency>
				<groupId>junit</groupId>
				<artifactId>junit</artifactId>
				<version>${junit.version}</version>
			</dependency>
			<dependency>
				<groupId>org.codehaus.groovy</groupId>
				<artifactId>groovy-all</artifactId>
				<version>${org.codehaus.groovy.version}</version>
				<type>pom</type>
				<exclusions>
				    <exclusion>
					    <artifactId>tools</artifactId>
					    <groupId>com.sun</groupId>           		
				    </exclusion>
			    </exclusions>
			</dependency>
			<!--End of General -->
			<!--Spring Framework -->
			<dependency>
				<groupId>org.springframework</groupId>
				<artifactId>spring-beans</artifactId>
				<version>${spring.version}</version>
			</dependency>
			<dependency>
				<groupId>org.springframework</groupId>
				<artifactId>spring-context</artifactId>
				<version>${spring.version}</version>
				<exclusions>
					<!-- Exclude Commons Logging in favor of SLF4j -->
					<exclusion>
						<groupId>commons-logging</groupId>
						<artifactId>commons-logging</artifactId>
					</exclusion>
				</exclusions>
			</dependency>
			<dependency>
				<groupId>org.springframework</groupId>
				<artifactId>spring-context-support</artifactId>
				<version>${spring.version}</version>
			</dependency>
			<dependency>
				<groupId>org.springframework</groupId>
				<artifactId>spring-core</artifactId>
				<version>${spring.version}</version>
				<exclusions>
					<exclusion>
						<groupId>org.springframework</groupId>
                        <artifactId>spring-jcl</artifactId>
					</exclusion>
				</exclusions>
			</dependency>
			<dependency>
				<groupId>org.springframework</groupId>
				<artifactId>spring-aop</artifactId>
				<version>${spring.version}</version>
			</dependency>
			<dependency>
				<groupId>org.springframework</groupId>
				<artifactId>spring-expression</artifactId>
				<version>${spring.version}</version>
			</dependency>
			<dependency>
				<groupId>org.springframework</groupId>
				<artifactId>spring-jdbc</artifactId>
				<version>${spring.version}</version>
			</dependency>
			<dependency>
				<groupId>org.springframework</groupId>
				<artifactId>spring-orm</artifactId>
				<version>${spring.version}</version>
			</dependency>
			<dependency>
				<groupId>org.springframework</groupId>
				<artifactId>spring-tx</artifactId>
				<version>${spring.version}</version>
			</dependency>
			<dependency>
				<groupId>org.springframework</groupId>
				<artifactId>spring-webmvc</artifactId>
				<version>${spring.version}</version>
			</dependency>
			<dependency>
				<groupId>org.springframework</groupId>
				<artifactId>spring-web</artifactId>
				<version>${spring.version}</version>
			</dependency>
			<dependency>
				<groupId>org.springframework</groupId>
				<artifactId>spring-test</artifactId>
				<version>${spring.version}</version>
			</dependency>
			<!--End of Spring Framework -->
			<!-- web -->
			<dependency>
				<groupId>javax.servlet</groupId>
				<artifactId>javax.servlet-api</artifactId>
				<version>${javax.servlet.servlet-api.version}</version>
			</dependency>
			<dependency>
				<groupId>javax.servlet.jsp.jstl</groupId>
				<artifactId>jstl-api</artifactId>
				<version>${javax.servlet.jstl.version}</version>
			</dependency>
			<dependency>
				<groupId>org.glassfish.web</groupId>
				<artifactId>jstl-impl</artifactId>
				<version>${javax.servlet.jstl.version}</version>
			</dependency>
			<!--End of web -->
			<!--Persistence-->
			<dependency>
				<groupId>javax.persistence</groupId>
				<artifactId>persistence-api</artifactId>
				<version>${javax.persistence.version}</version>
			</dependency>
			<dependency>
				<groupId>org.hibernate</groupId>
				<artifactId>hibernate-core</artifactId>
				<version>${org.hibernate.core.version}</version>
				<exclusions>
				    <!--
				    <exclusion>
					    <groupId>antlr</groupId>
                        <artifactId>antlr</artifactId>
				    </exclusion>					
					<exclusion>
					    <groupId>com.fasterxml</groupId>
                        <artifactId>classmate</artifactId>
					</exclusion>
					-->
					<exclusion>
					    <groupId>javax.xml.bind</groupId>
                        <artifactId>jaxb-api</artifactId>
					</exclusion>
					<exclusion>
					    <groupId>org.glassfish.jaxb</groupId>
                        <artifactId>jaxb-runtime</artifactId>
					</exclusion>
					<exclusion>
					    <groupId>org.jboss</groupId>
                        <artifactId>jandex</artifactId>
					</exclusion>
					<exclusion>
					    <groupId>org.javassist</groupId>
                        <artifactId>javassist</artifactId>
					</exclusion>
					<exclusion>
					    <groupId>javax.activation</groupId>
                        <artifactId>javax.activation-api</artifactId>
					</exclusion>
					<exclusion>
					    <groupId>org.jboss.logging</groupId>
                        <artifactId>jboss-logging</artifactId>
					</exclusion>
					<exclusion>
					    <groupId>org.jboss.spec.javax.transaction</groupId>
                        <artifactId>jboss-transaction-api_1.2_spec</artifactId>
					</exclusion>				
			    </exclusions>
			</dependency>
			<!--End of Persistence -->
			<dependency>
				<groupId>commons-fileupload</groupId>
				<artifactId>commons-fileupload</artifactId>
				<version>${commons.fileupload.version}</version>
			</dependency>
			<dependency>
				<groupId>commons-io</groupId>
				<artifactId>commons-io</artifactId>
				<version>${commons.io.version}</version>
			</dependency>
			<dependency>
				<groupId>commons-collections</groupId>
				<artifactId>commons-collections</artifactId>
				<version>${commons.collections.version}</version>
			</dependency>
			
			<dependency>
				<groupId>commons-lang</groupId>
				<artifactId>commons-lang</artifactId>
				<version>${commons.lang.version}</version>
			</dependency>
			<dependency>
				<groupId>org.apache.commons</groupId>
				<artifactId>commons-lang3</artifactId>
				<version>${commons.lang3.version}</version>
			</dependency>
			<dependency>
				<groupId>commons-beanutils</groupId>
				<artifactId>commons-beanutils</artifactId>
				<version>${commons.beanutils.version}</version>
				<exclusions>
				    <exclusion>
					    <groupId>commons-collections</groupId>
				        <artifactId>commons-collections</artifactId>
				    </exclusion>
				</exclusions>
			</dependency>
			<dependency>
                <groupId>org.apache.ant</groupId>
                <artifactId>ant</artifactId>
                <version>${org.apache.ant.version}</version>
				<exclusions>
				    <exclusion>
					    <groupId>com.sun</groupId>   
					    <artifactId>tools</artifactId>        		
				    </exclusion>
					<exclusion>
					    <groupId>org.apache.ant</groupId>
                        <artifactId>ant-launcher</artifactId>     		
				    </exclusion>
			    </exclusions>
            </dependency>
			<dependency>
                <groupId>org.apache.httpcomponents</groupId>
                <artifactId>httpclient</artifactId>
                <version>${org.apache.httpcomponents.httpclient.version}</version>
				<exclusions>
				    <exclusion>
					    <groupId>commons-codec</groupId>
                        <artifactId>commons-codec</artifactId>     		
				    </exclusion>
			    </exclusions>
            </dependency>
			<dependency>
                <groupId>org.apache.httpcomponents</groupId>
                <artifactId>httpcore</artifactId>
                <version>${org.apache.httpcomponents.httpcore.version}</version>
            </dependency>
			<!-- Quartz -->
			<dependency>
				<groupId>org.quartz-scheduler</groupId>
				<artifactId>quartz</artifactId>
				<version>${org.quartz-scheduler.version}</version>
				<exclusions>
				    <exclusion>
					    <groupId>com.mchange</groupId>
                        <artifactId>c3p0</artifactId>       		
				    </exclusion>
					<exclusion>
					    <groupId>com.zaxxer</groupId>
                        <artifactId>HikariCP-java7</artifactId>      		
				    </exclusion>
					<exclusion>
					    <groupId>com.mchange</groupId>
                        <artifactId>mchange-commons-java</artifactId>      		
				    </exclusion>
					<exclusion>
					    <groupId>org.slf4j</groupId>
                        <artifactId>slf4j-api</artifactId>         		
				    </exclusion>
			    </exclusions>
			</dependency>
			
			<!-- Mudules -->
			<dependency>
				<groupId>com.taiwanmobile</groupId>
				<artifactId>web-ivp</artifactId>
				<version>${project.version}</version>
			</dependency>
			<dependency>
				<groupId>com.taiwanmobile</groupId>
				<artifactId>service</artifactId>
				<version>${project.version}</version>
			</dependency>
			<dependency>
				<groupId>com.taiwanmobile</groupId>
				<artifactId>persist</artifactId>
				<version>${project.version}</version>
			</dependency>
			<dependency>
				<groupId>com.taiwanmobile</groupId>
				<artifactId>common</artifactId>
				<version>${project.version}</version>
			</dependency>
			<dependency>
				<groupId>com.taiwanmobile</groupId>
				<artifactId>batch</artifactId>
				<version>${project.version}</version>
			</dependency>
			<!-- Report -->
			<dependency>
				<groupId>jasperreports</groupId>
				<artifactId>jasperreports</artifactId>
				<version>${net.sf.jasperreports.version}</version>
				<exclusions>
				    <exclusion>
					    <groupId>commons-digester</groupId>
			            <artifactId>commons-digester</artifactId>          		
				    </exclusion>
					<exclusion>
					    <groupId>jfree</groupId>
			            <artifactId>jcommon</artifactId>         		
				    </exclusion>
					<exclusion>
					    <groupId>eclipse</groupId>
			            <artifactId>jdtcore</artifactId>         		
				    </exclusion>
					<exclusion>
					    <groupId>jfree</groupId>
			            <artifactId>jfreechart</artifactId>        		
				    </exclusion>
					<exclusion>
					    <groupId>xml-apis</groupId>
			            <artifactId>xml-apis</artifactId>       		
				    </exclusion>
					<exclusion>
					    <groupId>commons-collections</groupId>
				        <artifactId>commons-collections</artifactId>
				    </exclusion>
					<exclusion>
					    <groupId>org.bouncycastle</groupId>
				        <artifactId>bcprov-jdk14</artifactId>
				    </exclusion>
			    </exclusions>
			</dependency>
			<dependency>
			    <groupId>commons-digester</groupId>
			    <artifactId>commons-digester</artifactId>
			    <version>${commons-digester.version}</version>
		    </dependency>
			<!-- Excel -->
			<dependency>
                <groupId>org.apache.poi</groupId>
                <artifactId>poi</artifactId>
                <version>${org.apache.poi.version}</version>
				<exclusions>
				    <exclusion>
					    <groupId>com.zaxxer</groupId>
                        <artifactId>SparseBitSet</artifactId>         		
				    </exclusion>
					<exclusion>
					    <groupId>org.slf4j</groupId>
                        <artifactId>jcl-over-slf4j</artifactId>        		
				    </exclusion>
					<exclusion>
					    <groupId>org.slf4j</groupId>
                        <artifactId>slf4j-api</artifactId>         		
				    </exclusion>
				</exclusions>
            </dependency>
			<!-- PDF -->
            <dependency>
				<groupId>com.lowagie</groupId>
				<artifactId>itextasian</artifactId>
				<version>${com.lowagie.itextasian.version}</version>
			</dependency>
			<dependency>
			    <groupId>com.lowagie</groupId>
			    <artifactId>itext</artifactId>
			    <version>${com.lowagie.itext.version}</version>
				<exclusions>
				    <exclusion>
					    <groupId>org.bouncycastle</groupId>
			            <artifactId>bcmail-jdk15on</artifactId>          		
				    </exclusion>
					<exclusion>
					    <groupId>org.bouncycastle</groupId>
			            <artifactId>bcpkix-jdk15on</artifactId>         		
				    </exclusion>
					<exclusion>
					    <groupId>org.bouncycastle</groupId>
			            <artifactId>bcprov-jdk15on</artifactId>         		
				    </exclusion>
					<exclusion>
					    <groupId>org.bouncycastle</groupId>
			            <artifactId>bcprov-jdk14</artifactId>         		
				    </exclusion>
					<exclusion>
					    <groupId>bouncycastle</groupId>
			            <artifactId>bcprov-jdk14</artifactId>         		
				    </exclusion>
			    </exclusions>
		    </dependency>
			<dependency>
				<groupId>com.caucho</groupId>
				<artifactId>hessian</artifactId>
				<version>${com.caucho.version}</version>
			</dependency>
			
			<dependency>
				<groupId>com.opencsv</groupId>
				<artifactId>opencsv</artifactId>
				<version>${com.opencsv.version}</version>
			</dependency>
			
			<!-- JSON -->
			<dependency>
                <groupId>com.metaparadigm</groupId>
                <artifactId>json-rpc</artifactId>
                <version>${com.metaparadigm.json-rpc.version}</version>
            </dependency>
			
			<dependency>
				<groupId>org.owasp.esapi</groupId>
				<artifactId>esapi</artifactId>
				<version>${org.owasp.esapi.version}</version>
				<exclusions>		
				    <exclusion>
					    <artifactId>commons-beanutils-core</artifactId>
					    <groupId>commons-beanutils</groupId>
				    </exclusion>
					<exclusion>
					    <artifactId>bsh-core</artifactId>
					    <groupId>org.beanshell</groupId>
				    </exclusion>
					<exclusion>
						<artifactId>commons-codec</artifactId>
						<groupId>commons-codec</groupId>		   
				    </exclusion>
					<exclusion>
				        <groupId>log4j</groupId>
				        <artifactId>log4j</artifactId>
				    </exclusion>
				    <exclusion>
				        <groupId>org.slf4j</groupId>
					    <artifactId>slf4j-simple</artifactId>
				    </exclusion>
				    <exclusion>
				        <groupId>org.owasp.antisamy</groupId>
					    <artifactId>antisamy</artifactId>
				    </exclusion>
					<exclusion>
					    <groupId>org.apache.xmlgraphics</groupId>
                        <artifactId>batik-css</artifactId>
					</exclusion>
					<exclusion>
					    <groupId>commons-configuration</groupId>
                        <artifactId>commons-configuration</artifactId>
					</exclusion>
					<exclusion>
					    <groupId>xom</groupId>
                        <artifactId>xom</artifactId>
					</exclusion>
					<exclusion>
					    <groupId>commons-collections</groupId>
				        <artifactId>commons-collections</artifactId>
				    </exclusion>
			    </exclusions>
			</dependency>
			
			<!-- jackson-->
		    <dependency>
			    <groupId>com.fasterxml.jackson.core</groupId>
			    <artifactId>jackson-core</artifactId>
			    <version>${com.fasterxml.jackson.version}</version>
		    </dependency>
		    <dependency>
			    <groupId>com.fasterxml.jackson.core</groupId>
			    <artifactId>jackson-annotations</artifactId>
			    <version>${com.fasterxml.jackson.version}</version>
		    </dependency>
		    <dependency>
			    <groupId>com.fasterxml.jackson.core</groupId>
			    <artifactId>jackson-databind</artifactId>
			    <version>${com.fasterxml.jackson.version}</version>
		    </dependency>
			<!--
			<dependency>
                <groupId>org.dom4j</groupId>
                <artifactId>dom4j</artifactId>
                <version>2.1.3</version>
				<exclusions>
				    <exclusion>
					    <groupId>*</groupId>
					    <artifactId>*</artifactId>
				    </exclusion>
			    </exclusions>
            </dependency>
			<dependency>
                <groupId>xpp3</groupId>
                <artifactId>xpp3</artifactId>
                <version>1.1.4c</version>
				<exclusions>
				    <exclusion>
					    <groupId>*</groupId>
					    <artifactId>*</artifactId>
				    </exclusion>
			    </exclusions>
            </dependency>
			<dependency>
                <groupId>com.thoughtworks.xstream</groupId>
                <artifactId>xstream</artifactId>
                <version>1.4.18</version>
				<exclusions>
				    <exclusion>
					    <groupId>*</groupId>
					    <artifactId>*</artifactId>
				    </exclusion>
			    </exclusions>
            </dependency>
			-->
			<!-- Export Excel Error -->  
			<dependency>
				<groupId>ireport</groupId>
				<artifactId>jdt-compiler</artifactId>
				<version>${ireport.jdt-compiler.version}</version>
			</dependency>  
		</dependencies>
		
	</dependencyManagement>
	
	<!-- Build Settings -->
	<build>
		<plugins>
			<!-- specify the dependent jdbc driver here -->
			<plugin>
				<groupId>org.apache.maven.plugins</groupId>
				<artifactId>maven-surefire-plugin</artifactId>
				<version>${maven-surefire-plugin.version}</version>
				<configuration>
					<useFile>false</useFile>
					<trimStackTrace>true</trimStackTrace>
					<printSummary>true</printSummary>
					<disableXmlReport>true</disableXmlReport>
				</configuration>
			</plugin>
			<plugin>
				<groupId>org.apache.maven.plugins</groupId>
				<artifactId>maven-compiler-plugin</artifactId>
				<version>${maven-compiler-plugin.version}</version>
				<configuration>
					<encoding>${project.build.sourceEncoding}</encoding>
					<source>${jdk.version}</source>
					<target>${jdk.version}</target>
				</configuration>
			</plugin>
		</plugins>
	</build>
	
	<!-- Environment Settings -->
	<pluginRepositories>
        <pluginRepository>
            <id>central</id>
            <name>Central Repository</name>
            <url>https://repo1.maven.org/maven2/</url>
            <layout>default</layout>
            <snapshots>
                <enabled>false</enabled>
            </snapshots>
            <releases>
                <updatePolicy>never</updatePolicy>
            </releases>
        </pluginRepository>
    </pluginRepositories>
    <repositories>
        <repository>
            <id>central</id>
            <name>Central Repository</name>
            <url>https://repo1.maven.org/maven2/</url>
            <layout>default</layout>
            <snapshots>
                <enabled>false</enabled>
            </snapshots>
        </repository>
    </repositories>
	
</project>
	

```
