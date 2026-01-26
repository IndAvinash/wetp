from django.urls import path
from .views import RegisterView, LoginView, MeView, EmployeeRegisterView, EmployeeLoginView, EmployeeMeView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='api-register'),
    path('login/', LoginView.as_view(), name='api-login'),
    path('me/', MeView.as_view(), name='api-me'),
    path('employee/register/', EmployeeRegisterView.as_view(), name='employee-register'),
    path('employee/login/', EmployeeLoginView.as_view(), name='employee-login'),
    path('employee/me/', EmployeeMeView.as_view(), name='employee-me'),
]
